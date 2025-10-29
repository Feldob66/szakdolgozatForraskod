using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;
using System.Collections.Generic;
using System.Linq;

public class MenuController : MonoBehaviour
{
    public GameObject endPanel;
    public Text[] countText;
    public GameObject[] pauseUI; //index 0: button, index 1: panel
    private static bool isFirstLoad = true;
    private Dictionary<int, float> cameraRotations = new Dictionary<int, float>(); // Track current rotation
    public GameObject[] rotationButtons; // Array to hold the 4 rotation buttons

    // Call these from your UI buttons
    public void RotatePlayer1Left() { Move90(true, 0); }
    public void RotatePlayer1Right() { Move90(false, 0); }
    public void RotatePlayer2Left() { Move90(true, 1); }
    public void RotatePlayer2Right() { Move90(false, 1); }

    private void Awake()
    {
        // Only redirect to menu on first game start
        if (isFirstLoad && SceneManager.GetActiveScene().buildIndex != 0)
        {
            isFirstLoad = false;
            SceneManager.LoadScene(0);
            return;
        }
        isFirstLoad = false;
    }

    void Start()
    {
        if (endPanel != null)
        {
            endPanel.SetActive(false);
            endPanel.transform.GetChild(0).GetComponent<Text>().text = "";
        }

        Time.timeScale = 1f;
        // Initialize camera rotations
        cameraRotations[0] = 0f; // Player 1 starting at 0 degrees
        cameraRotations[1] = 0f; // Player 2 starting at 0 degrees
    }

    public void TransitionScene(int level)
    {
        Time.timeScale = 1f;
        SceneManager.LoadScene(level);
    }

    public void Pause()
    {
        if (pauseUI == null || pauseUI.Length < 2) return;

        Time.timeScale = 0;
        pauseUI[0].SetActive(false);
        pauseUI[1].SetActive(true);

        // Hide rotation buttons
        if (rotationButtons != null)
        {
            foreach (var button in rotationButtons)
            {
                if (button != null) button.SetActive(false);
            }
        }
    }
    public void ShowScoreboard()
    {
        if (endPanel != null)
        {
            endPanel.SetActive(true);
            string scoreboardText = "";
            var players = FindObjectsByType<PlayerController>(FindObjectsSortMode.None);
            foreach (var player in players)
            {
                scoreboardText += $"Player {player.playerIndex + 1}: {player.ShotCount} shots\n";
            }
            endPanel.transform.GetChild(0).GetComponent<Text>().text = scoreboardText;
        }
    }
    public void UnPause()
    {
        if (pauseUI == null || pauseUI.Length < 2) return;

        Time.timeScale = 1;
        pauseUI[0].SetActive(true);
        pauseUI[1].SetActive(false);

        // Show rotation buttons
        if (rotationButtons != null)
        {
            foreach (var button in rotationButtons)
            {
                if (button != null) button.SetActive(true);
            }
        }
    }

    public void LoseGame()
    {
        if (endPanel != null)
        {
            endPanel.SetActive(true);
            endPanel.transform.GetChild(0).GetComponent<Text>().text = "Game Over...";
        }
    }

    public void WinGame(int playerIndex = 0)
    {
        if (endPanel != null)
        {
            endPanel.SetActive(true);
            string winnerText = playerIndex == 0
                ? "Player 1 Won!"
                : "Player 2 Won!";
            endPanel.transform.GetChild(0).GetComponent<Text>().text = winnerText;
        }
    }

    public void Move90(bool leftOrRight, int playerIndex)
    {
        PlayerController[] players = FindObjectsByType<PlayerController>(FindObjectsSortMode.None);
        PlayerController targetPlayer = players.FirstOrDefault(p => p.playerIndex == playerIndex);

        if (targetPlayer != null)
        {
            Camera playerCamera = targetPlayer.transform.parent.GetChild(1).GetComponent<Camera>();
            CameraController cameraController = playerCamera.GetComponent<CameraController>();

            if (playerCamera != null && cameraController != null)
            {
                Vector3 ballPos = targetPlayer.transform.position;
                Vector3 camPos = playerCamera.transform.position;

                // Calculate current offset
                Vector3 currentOffset = camPos - ballPos;

                // Calculate new offset
                Vector3 newOffset;
                if (leftOrRight)
                {
                    newOffset = new Vector3(
                        currentOffset.z,     // z = x
                        currentOffset.y,     
                        -currentOffset.x     // x = -z
                    );
                }
                else
                {
                    newOffset = new Vector3(
                        -currentOffset.z,    // z = -x
                        currentOffset.y,     
                        currentOffset.x      // x = z
                    );
                }

                // Update the camera controller's offset
                cameraController.UpdateOffset(newOffset);

                // Update rotation tracking
                if (!cameraRotations.ContainsKey(playerIndex))
                {
                    cameraRotations[playerIndex] = 0f;
                }
                cameraRotations[playerIndex] = (cameraRotations[playerIndex] + (leftOrRight ? 90f : -90f)) % 360f;

                // Update rotation
                playerCamera.transform.rotation = Quaternion.Euler(45f, cameraRotations[playerIndex], 0f);
            }
        }
    }

    public void AddCountText(int playerIndex, int count)
    {
        if (countText != null && playerIndex < countText.Length)
        {
            countText[playerIndex].text = "Shots: " + count.ToString();
        }
    }
    public void StartNextHole()
    {
        var players = FindObjectsByType<PlayerController>(FindObjectsSortMode.None);
        foreach (var player in players)
        {
            player.ResetForNewHole();
        }

        if (endPanel != null)
            endPanel.SetActive(false);

        // Reset shot counter UI as well (if you have it)
        AddCountText(0, 0);
        AddCountText(1, 0);
    }

    public void QuitGame()
    {
#if UNITY_EDITOR
        UnityEditor.EditorApplication.isPlaying = false;
#else
            Application.Quit();
#endif
    }
}