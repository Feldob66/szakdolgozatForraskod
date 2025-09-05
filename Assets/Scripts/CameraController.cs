using UnityEngine;

public class CameraController : MonoBehaviour
{
    public GameObject player;
    private Vector3 offset;
    private bool isRotating = false;

    void Start()
    {
        offset = transform.position - player.transform.position;
    }

    void LateUpdate()
    {
        if (!isRotating)
        {
            transform.position = player.transform.position + offset;
        }
    }

    public void UpdateOffset(Vector3 newOffset)
    {
        offset = newOffset;
    }
}
