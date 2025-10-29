using UnityEngine;

public class CameraController : MonoBehaviour
{
    public GameObject player;
    private Vector3 offset;
    private float rotationY = 0f;
    private float rotationX = 0f;
    public float sensitivity = 5f;
    private Camera cam;
    private bool isDragging = false;
    private bool dragStartedInViewport = false;


    void Start()
    {
        offset = transform.position - player.transform.position;
        cam = GetComponent<Camera>();
        Vector3 angles = transform.eulerAngles;
        rotationX = angles.y;
        rotationY = angles.x;
    }

    void LateUpdate()
    {
        if (Input.GetMouseButtonDown(1))
        {
            // Start dragging - check where drag started!
            isDragging = true;
            dragStartedInViewport = IsMouseInViewport();
        }

        if (Input.GetMouseButtonUp(1))
        {
            isDragging = false;
            dragStartedInViewport = false;
        }

        if (isDragging && dragStartedInViewport)
        {
            rotationX += Input.GetAxis("Mouse X") * sensitivity;
            rotationY -= Input.GetAxis("Mouse Y") * sensitivity;
            rotationY = Mathf.Clamp(rotationY, -80, 80);

            Quaternion rot = Quaternion.Euler(rotationY, rotationX, 0);
            transform.position = player.transform.position + rot * offset;
            transform.LookAt(player.transform.position);
        }
        else
        {
            transform.position = player.transform.position + Quaternion.Euler(rotationY, rotationX, 0) * offset;
            transform.LookAt(player.transform.position);
        }
    }

    // Only rotate when mouse is inside this camera's half of the split screen
    bool IsMouseInViewport()
    {
        Vector3 mousePos = Input.mousePosition;
        Rect camRect = cam.rect;
        float screenW = Screen.width;
        float screenH = Screen.height;

        float leftEdge = camRect.x * screenW;
        float rightEdge = (camRect.x + camRect.width) * screenW;
        float topEdge = (1f - camRect.y) * screenH;
        float bottomEdge = (1f - (camRect.y + camRect.height)) * screenH;

        // In Unity, y=0 is bottom. This checks both x and y
        return mousePos.x >= leftEdge && mousePos.x <= rightEdge &&
               mousePos.y >= bottomEdge && mousePos.y <= topEdge;
    }

    public void UpdateOffset(Vector3 newOffset)
    {
        offset = newOffset;
    }
}
