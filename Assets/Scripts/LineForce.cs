using UnityEngine;

public class LineForce : MonoBehaviour
{
    [SerializeField] private LineRenderer lineRenderer;
    private bool isIdle;
    private bool isAiming;
    private new Rigidbody rigidbody;
    [SerializeField] private float stopVelocity = .05f;
    [SerializeField] private float shotPower = 150f;

    private void Awake()
    {
        rigidbody = GetComponent<Rigidbody>();
        isAiming = false;
        lineRenderer.enabled = false;
    }
    private void Start()
    {
        // Make sure line renderer is assigned
        if (lineRenderer == null)
        {
            lineRenderer = GetComponent<LineRenderer>();
        }
        lineRenderer.enabled = false; // Start with line hidden
    }

    private void OnMouseDown()
    {
        if (isIdle)
        {
            isAiming = true;
        }
    }
    private void ProcessAim()
    {
        if (!isAiming || !isIdle)
        {
            return;
        }
        Vector3? worldPoint = CastMouseClickRay();
        if (worldPoint.HasValue)
        {
            DrawLine(worldPoint.Value);
            if (Input.GetMouseButtonUp(0))
            {
                Shoot(worldPoint.Value);
            }
        }
        else
        {
            lineRenderer.enabled = false;
        }
    }
    private void Shoot(Vector3 worldPoint)
    {
        isAiming = false;
        lineRenderer.enabled = false;

        Vector3 horizontalWorldPoint = new Vector3(worldPoint.x, transform.position.y, worldPoint.z);
        Vector3 direction = (horizontalWorldPoint - transform.position).normalized;
        float strength = Vector3.Distance(horizontalWorldPoint, transform.position);

        rigidbody.AddForce(direction * strength * shotPower);
        isIdle = false;
    }
    private void FixedUpdate()
    {
        if (rigidbody.linearVelocity.magnitude < stopVelocity)
        {
            Stop();
        }
        ProcessAim();
    }

    private void Stop()
    {
        rigidbody.linearVelocity = Vector3.zero;
        rigidbody.angularVelocity = Vector3.zero;
        isIdle = true;
    }

    private void DrawLine(Vector3 worldPoint)
    {
        Vector3[] positions = {
            transform.position,
            worldPoint
        };
        lineRenderer.SetPositions(positions);
        lineRenderer.enabled = true;
    }

    private Vector3? CastMouseClickRay()
    {
        Ray ray = Camera.main.ScreenPointToRay(Input.mousePosition);
        RaycastHit hit;

        if (Physics.Raycast(ray, out hit))
        {
            return hit.point;
        }

        return null;
    }
}