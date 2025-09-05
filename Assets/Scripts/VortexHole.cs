using UnityEngine;

public class VortexHole : MonoBehaviour
{
    [SerializeField] private float vortexForce = 10f;
    public bool HasSomeoneWon { get; set; }

    private void Start()
    {
        HasSomeoneWon = false;
    }

    private void OnTriggerStay(Collider other)
    {
        if (other.CompareTag("Player") && !HasSomeoneWon)
        {
            // Apply suction force
            Vector3 directionToCenter = (transform.position - other.transform.position).normalized;
            other.attachedRigidbody.AddForce(directionToCenter * vortexForce);
        }
    }
}