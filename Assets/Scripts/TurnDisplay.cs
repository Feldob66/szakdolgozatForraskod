using UnityEngine;
using UnityEngine.UI;
using TMPro;

public class TurnDisplay : MonoBehaviour
{
    public Image innerImage; // drag TurnDisplayInner here
    public TMP_Text turnText; // drag TurnDisplayText here

    // Colors for orange and green
    public Color orangeColor = new Color(1f, 0.5f, 0f); // #ff8000
    public Color greenColor = new Color(0f, 0.8f, 0.2f); // #00cc33

    // Call this every time the turn changes!
    public void UpdateTurnDisplay(int currentPlayerIndex)
    {
        if (currentPlayerIndex == 0) // Orange's turn
        {
            innerImage.color = orangeColor;
            turnText.text = "Orange's turn";
        }
        else
        {
            innerImage.color = greenColor;
            turnText.text = "Green's turn";
        }
    }
}
