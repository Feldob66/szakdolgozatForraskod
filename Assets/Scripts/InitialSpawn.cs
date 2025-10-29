using UnityEngine;
using UnityEngine.InputSystem;

public class InitialSpawn : MonoBehaviour
{
    public GameObject prefab;
    void Start()
    {
        var player1 = PlayerInput.Instantiate(prefab, 0, "WASD", 0, Keyboard.current); // Left, Orange
        var player2 = PlayerInput.Instantiate(prefab, 1, "Arrows", 1, Keyboard.current); // Right, Green

        // Position players
        player1.transform.position = new Vector3(-2, 0.5f, 0);
        player2.transform.position = new Vector3(2, 0.5f, 0);

        // Get/Set camera references
        Camera camera1 = player1.transform.parent.GetChild(1).GetComponent<Camera>();
        Camera camera2 = player2.transform.parent.GetChild(1).GetComponent<Camera>();

        // Split screen setup
        camera1.rect = new Rect(0, 0, 0.5f, 1);
        camera2.rect = new Rect(0.5f, 0, 0.5f, 1);

        // Position and rotate cameras
        camera1.transform.position = new Vector3(-2, 10, -10);
        camera2.transform.position = new Vector3(2, 10, -10);

        Quaternion cameraRotation = Quaternion.Euler(45, 0, 0);
        camera1.transform.rotation = cameraRotation;
        camera2.transform.rotation = cameraRotation;

        // In InitialSpawn.cs, after you move them:
        player1.GetComponent<PlayerController>().SaveStartPosition();
        player2.GetComponent<PlayerController>().SaveStartPosition();

        // Audio listener setup
        camera1.GetComponent<AudioListener>().enabled = false;

        // Set player indices and initial turn
        var pc1 = player1.GetComponent<PlayerController>();
        var pc2 = player2.GetComponent<PlayerController>();

        pc1.playerIndex = 0; // Orange, left
        pc2.playerIndex = 1; // Green, right

        // Reset their state (optional safety)
        pc1.isMyTurn = true;
        pc2.isMyTurn = false;
    }
}