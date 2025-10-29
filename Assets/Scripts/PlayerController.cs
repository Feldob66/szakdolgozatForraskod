using System.Collections.Generic;
using System.Linq;
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerController : MonoBehaviour
{

    [Header("Trajectory Settings")]
    [SerializeField] private float maxPullDistance = 3f; // OK
    private const float SHOT_POWER = 3.6f;
    private const float BOUNCE_MULTIPLIER = 0.5f;
    private const float MAX_BOUNCE_FORCE = 6f;
    private const float MIN_BOUNCE_SPEED = 0.5f;
    private const float GROUND_FRICTION = 0.95f;
    private const float MIN_LAUNCH_ANGLE = 20f;
    private const float MAX_LAUNCH_ANGLE = 45f;
    private const float TRAJECTORY_TIME_STEP = 0.1f;
    private const int MAX_BOUNCES = 3;
    private static readonly Color PLAYER_1_COLOR = new Color(1f, 0.647f, 0f, 1f); // Orange (FFA500)
    private static readonly Color PLAYER_2_COLOR = Color.green;
    public bool HasCompletedHole = false;
    private Vector3 originalStartPosition;


    // Visual Prediction Parameters
    [Header("Prediction Visuals")]
    [SerializeField] private int dotCount = 20;
    [SerializeField] private GameObject trajectoryPointPrefab;
    [SerializeField] private LineRenderer powerLineRenderer;
    [SerializeField] private LineRenderer lineRenderer;

    // Movement and Game State Parameters
    [Header("Movement Settings")]
    [SerializeField] private float stopVelocity = 0.02f;

    // Core Game Components
    private Rigidbody rb;
    private Camera playerCamera;
    private MenuController menuController;
    private ScoreHandler scoreHandler;
    private AudioSource pop;
    private Transform respawnPoint;

    // Game State Tracking
    public int playerIndex;
    private bool isIdle = true;
    private bool isAiming;
    public bool isMyTurn;
    private float screenHalf;

    // Trajectory and Aiming Variables
    private List<GameObject> trajectoryPoints = new List<GameObject>();
    private List<Vector3> lastCalculatedTrajectory;
    private Vector3 currentPullPoint;
    private Vector3 pullStartPoint;
    private Vector3 lastValidPosition;
    private int shotCount;
    public int ShotCount { get { return shotCount; } }

    void Start()
    {
        // Get/Set components and references
        pop = GetComponent<AudioSource>();
        rb = GetComponent<Rigidbody>();
        // Center the collider and center of mass to the visual mesh
        Mesh ballMesh = GetComponent<MeshFilter>().mesh;
        GetComponent<SphereCollider>().center = ballMesh.bounds.center;
        rb.centerOfMass = ballMesh.bounds.center;
        respawnPoint = GameObject.Find("RespawnPoint").transform;
        menuController = GameObject.Find("Canvas").GetComponent<MenuController>();
        scoreHandler = GameObject.Find("Canvas/CountPanel").GetComponent<ScoreHandler>();
        playerCamera = transform.parent.GetChild(1).GetComponent<Camera>();

        // Initialize variables
        shotCount = 0;
        lastValidPosition = transform.position;
        screenHalf = playerIndex == 0 ? 0.5f : 1.0f;
        isMyTurn = playerIndex == 0;
        menuController.AddCountText(playerIndex, shotCount);

        // Set ball colors
        MeshRenderer meshRenderer = GetComponent<MeshRenderer>();
        Material newMaterial = new Material(Shader.Find("Universal Render Pipeline/Lit"));
        Color playerColor = playerIndex == 0 ? PLAYER_1_COLOR : PLAYER_2_COLOR;
        newMaterial.SetColor("_BaseColor", playerColor);
        newMaterial.SetColor("_EmissionColor", playerColor);
        meshRenderer.material = newMaterial;

        // Setup line renderers
        if (lineRenderer == null)
        {
            lineRenderer = GetComponent<LineRenderer>();
        }
        if (powerLineRenderer == null)
        {
            powerLineRenderer = transform.Find("PowerLine")?.GetComponent<LineRenderer>();
        }

        // Configure lines
        lineRenderer.enabled = false;
        powerLineRenderer.enabled = false;

        // Setup power line shape with white color
        powerLineRenderer.numCapVertices = 10;
        powerLineRenderer.numCornerVertices = 10;
        powerLineRenderer.startWidth = transform.localScale.x;
        powerLineRenderer.endWidth = transform.localScale.x / 2f;
        powerLineRenderer.startColor = Color.white;
        powerLineRenderer.endColor = Color.white;

        // Create trajectory point
        for (int i = 0; i < dotCount; i++)
        {
            GameObject point = Instantiate(trajectoryPointPrefab, transform);
            point.transform.localScale = Vector3.one * 0.8f;

            // Get point renderer
            MeshRenderer pointRenderer = point.GetComponent<MeshRenderer>();

            // Create new material using URP lit shader
            Material pointMaterial = new Material(Shader.Find("Universal Render Pipeline/Lit"));

            // Set up material properties for transparency
            pointMaterial.SetFloat("_WorkflowMode", 0);
            pointMaterial.SetFloat("_Surface", 1);
            pointMaterial.SetFloat("_Blend", 0);
            pointMaterial.EnableKeyword("_SURFACE_TYPE_TRANSPARENT");
            pointMaterial.SetShaderPassEnabled("ShadowCaster", false);
            pointMaterial.SetInt("_SrcBlend", (int)UnityEngine.Rendering.BlendMode.SrcAlpha);
            pointMaterial.SetInt("_DstBlend", (int)UnityEngine.Rendering.BlendMode.OneMinusSrcAlpha);
            pointMaterial.SetInt("_ZWrite", 0);
            pointMaterial.SetColor("_BaseColor", new Color(1, 1, 1, 0.36f));
            pointMaterial.renderQueue = 3000;

            // Apply the material
            pointRenderer.material = pointMaterial;

            // Remove collider if it exists
            Collider collider = point.GetComponent<Collider>();
            if (collider != null)
            {
                DestroyImmediate(collider);
            }

            point.SetActive(false);
            trajectoryPoints.Add(point);
        }
    }

    private Vector3 CalculateBounceVelocity(Vector3 incomingVelocity, Vector3 normal)
    {
        Vector3 reflection = Vector3.Reflect(incomingVelocity, normal);
        float angleWithUp = Vector3.Angle(normal, Vector3.up);
        float multiplier = BOUNCE_MULTIPLIER;
        // Boost plinko wall bounces
        if (angleWithUp > 85f) multiplier *= 1.2f;
        float currentSpeed = incomingVelocity.magnitude;
        return reflection.normalized * (currentSpeed * multiplier);
        // No Y flattening; ramps work naturally.
    }


    private void DrawLine(Vector3 targetPoint)
    {
        Vector3 direction = (targetPoint - transform.position);
        float totalDistance = direction.magnitude;
        if (totalDistance < 0.001f) return;

        direction /= totalDistance;
        List<Vector3> positions = CalculateTrajectory(direction, totalDistance);

        // Update trajectory visualization
        for (int i = 0; i < trajectoryPoints.Count; i++)
        {
            if (i < positions.Count)
            {
                trajectoryPoints[i].transform.position = positions[i];
                trajectoryPoints[i].SetActive(true);
            }
            else
            {
                trajectoryPoints[i].SetActive(false);
            }
        }

        // Calculate pull distance
        float pullDistance = Vector3.Distance(transform.position, currentPullPoint);

        // Determine base color for the player
        Color baseColor = playerIndex == 0 ? PLAYER_1_COLOR : PLAYER_2_COLOR;

        // Set line color based on pull distance
        Color lineColor = pullDistance > maxPullDistance ? Color.red : baseColor;

        // Add transparency
        lineColor.a = 0.8f;  // 80% opacity

        // Update power line
        powerLineRenderer.startColor = lineColor;
        powerLineRenderer.endColor = lineColor;
        powerLineRenderer.positionCount = 2;
        powerLineRenderer.SetPositions(new Vector3[] { transform.position, currentPullPoint });
        powerLineRenderer.enabled = true;
    }
    private void OnMouseEnter()
    {
        if (!isAiming && isIdle && isMyTurn && IsMouseInPlayerScreen())
        {
            Cursor.SetCursor(null, Vector2.zero, CursorMode.Auto);
        }
    }

    private void OnMouseExit()
    {
        if (!isAiming)
        {
            Cursor.SetCursor(null, Vector2.zero, CursorMode.Auto);
        }
    }

    private void OnMouseDown()
    {
        // Ensure mouse is on our half of split screen
        float normalizedMouseX = Input.mousePosition.x / Screen.width;
        if ((playerIndex == 0 && normalizedMouseX > 0.5f) ||
            (playerIndex == 1 && normalizedMouseX < 0.5f))
        {
            // Not on our side, don't allow aiming
            return;
        }

        // Only allow aiming if:
        // - This ball is the current player's turn
        // - Not completed
        // - Shots left
        // - Balls stopped
        if (isMyTurn && !HasCompletedHole && shotCount < 13 && AreBothBallsStopped())
        {
            isAiming = true;
            pullStartPoint = transform.position;
            currentPullPoint = transform.position;
            Cursor.SetCursor(null, Vector2.zero, CursorMode.Auto);
        }
    }

    private bool AreBothBallsStopped()
    {
        PlayerController[] players = FindObjectsByType<PlayerController>(FindObjectsSortMode.None);
        if (players == null || players.Length == 0)
            return false;

        var validPlayers = players.Where(player => player != null && player.rb != null && !player.HasCompletedHole && player.shotCount < 13);

        // Only consider balls still in play
        if (!validPlayers.Any())
            return true; // All done!

        return validPlayers.All(player => player.rb.linearVelocity.magnitude < stopVelocity);
    }

    private bool IsMouseInPlayerScreen()
    {
        if (!AreBothBallsStopped())
            return false;

        float normalizedMouseX = Input.mousePosition.x / Screen.width;
        return playerIndex == 0 ? normalizedMouseX < 0.5f : normalizedMouseX >= 0.5f;
    }

    private void ProcessAim()
    {
        if (!isAiming || !isIdle) return;

        // Get current mouse position in world space
        Plane groundPlane = new Plane(Vector3.up, transform.position);
        Ray ray = playerCamera.ScreenPointToRay(Input.mousePosition);

        if (groundPlane.Raycast(ray, out float enter))
        {
            currentPullPoint = ray.GetPoint(enter);
            currentPullPoint.y = transform.position.y;

            // Calculate pull vector
            Vector3 pullVector = currentPullPoint - transform.position;
            float pullDistance = pullVector.magnitude;

            // Hide lines when mouse is very close to the ball
            if (pullDistance < 0.5f)
            {
                powerLineRenderer.enabled = false;
                foreach (var point in trajectoryPoints)
                {
                    point.SetActive(false);
                }
            }
            else
            {
                // Calculate power based on pull distance
                float power = Mathf.Min(pullDistance, maxPullDistance);
                Vector3 shotDirection = -pullVector.normalized;

                // Draw the trajectory prediction
                Vector3 shotTarget = transform.position + (shotDirection * power * 1.8f);
                DrawLine(shotTarget);
            }

            // Check for shot release
            if (Input.GetMouseButtonUp(0))
            {
                if (pullDistance < 0.5f)
                {
                    isAiming = false;
                    powerLineRenderer.enabled = false;
                    foreach (var point in trajectoryPoints)
                    {
                        point.SetActive(false);
                    }
                }
                else
                {
                    Vector3 shotDirection = -pullVector.normalized;
                    Shoot(shotDirection * Mathf.Min(pullDistance, maxPullDistance));
                }

                Cursor.SetCursor(null, Vector2.zero, CursorMode.Auto);
            }
        }
    }
    public void ResetForNewHole()
    {
        shotCount = 0;
        HasCompletedHole = false;
        isMyTurn = (playerIndex == 0); // Or whichever logic starts the new round
        transform.position = originalStartPosition;
        gameObject.SetActive(true); // <- Important to show the ball!
        rb.linearVelocity = Vector3.zero;
        rb.angularVelocity = Vector3.zero;
        // Optionally reset color, UI, etc.
    }
    private void Awake()
    {
        // Create unique material instances for each ball
        MeshRenderer meshRenderer = GetComponent<MeshRenderer>();
        Material uniqueMaterial = new Material(meshRenderer.sharedMaterial);
        meshRenderer.material = uniqueMaterial;
    }
    private List<Vector3> CalculateTrajectory(Vector3 direction, float power)
    {
        List<Vector3> bouncePositions = new List<Vector3>();
        Vector3 currentPos = transform.position;
        Vector3 currentVelocity = CalculateInitialVelocity(direction, power);
        bouncePositions.Add(currentPos);

        for (int i = 0; i < dotCount * 2 && bouncePositions.Count < dotCount; i++)
        {
            Vector3 nextPos = CalculateArcPoint(currentPos, currentVelocity, TRAJECTORY_TIME_STEP);
            RaycastHit hit;
            Vector3 direction2Next = (nextPos - currentPos).normalized;
            float distance2Next = Vector3.Distance(currentPos, nextPos);

            if (Physics.Raycast(currentPos, direction2Next, out hit, distance2Next))
            {
                bouncePositions.Add(hit.point);
                currentVelocity = CalculateBounceVelocity(currentVelocity, hit.normal);
                currentPos = hit.point + hit.normal * 0.02f;
            }
            else
            {
                bouncePositions.Add(nextPos);
                currentPos = nextPos;
                currentVelocity += Physics.gravity * TRAJECTORY_TIME_STEP;
            }
        }

        return bouncePositions;
    }
    public void SaveStartPosition()
    {
        originalStartPosition = transform.position;
    }

    private void Shoot(Vector3 shotVector)
    {
        isAiming = false;

        // Hide all trajectory points
        foreach (var point in trajectoryPoints)
        {
            point.SetActive(false);
        }
        powerLineRenderer.enabled = false;

        // Increment shot count
        shotCount++;
        menuController.AddCountText(playerIndex, shotCount);

        // Use the last calculated trajectory if available
        if (lastCalculatedTrajectory != null && lastCalculatedTrajectory.Count > 1)
        {
            float power = shotVector.magnitude;
            Vector3 direction = (lastCalculatedTrajectory[1] - lastCalculatedTrajectory[0]).normalized;
            Vector3 launchVelocity = CalculateInitialVelocity(direction, power);
            rb.AddForce(launchVelocity, ForceMode.Impulse);
        }
        else
        {
            float power = shotVector.magnitude;
            Vector3 direction = shotVector.normalized;
            Vector3 launchVelocity = CalculateInitialVelocity(direction, power);
            rb.AddForce(launchVelocity, ForceMode.Impulse);
        }

        isIdle = false;
        SwapTurns();
    }

    void SwapTurns()
    {
        var players = FindObjectsByType<PlayerController>(FindObjectsSortMode.None);
        // 1. Find who currently has the turn.
        int currentPlayerIdx = -1;
        for (int i = 0; i < players.Length; ++i)
        {
            if (players[i].isMyTurn)
            {
                currentPlayerIdx = i;
                break;
            }
        }

        // 2. Clear all turns.
        foreach (var player in players)
            player.isMyTurn = false;

        // 3. Try to pass to the other (unfinished) player.
        int nextIdx = -1;
        for (int i = 1; i <= players.Length; ++i)
        {
            // You loop through remaining players in order after the current one, wrapping around.
            int testIdx = (currentPlayerIdx + i) % players.Length;
            var candidate = players[testIdx];
            if (!candidate.HasCompletedHole && candidate.ShotCount < 13)
            {
                nextIdx = testIdx;
                break;
            }
        }

        if (nextIdx != -1)
        {
            players[nextIdx].isMyTurn = true;
            // (Optional: visual/UI feedback here)
        }
        // If nextIdx stays -1, that means nobody can move, and your full "end game" code should trigger
        // using your scoreboard/gameover logic (should already be handled elsewhere).
    }
    private void CheckLoseOrNextTurn()
    {
        VortexHole hole = FindFirstObjectByType<VortexHole>();
        PlayerController[] players = FindObjectsByType<PlayerController>(FindObjectsSortMode.None);

        // Csak akkor ellenõrizzük a vesztési feltételt, ha még senki sem nyert
        if (hole != null && !hole.HasSomeoneWon)
        {
            // Ellenõrizzük, hogy mindkét játékos túllépte-e a lövésszámot
            bool allPlayersExceededShots = players.All(p => p.ShotCount >= 13);

            // Ellenõrizzük, hogy egyik labda sincs a lyukban
            bool noBallInHole = true;
            if (hole.gameObject.GetComponent<Collider>() is Collider holeCollider)
            {
                foreach (var player in players)
                {
                    if (Physics.ComputePenetration(
                        player.GetComponent<Collider>(),
                        player.transform.position,
                        player.transform.rotation,
                        holeCollider,
                        holeCollider.transform.position,
                        holeCollider.transform.rotation,
                        out Vector3 direction,
                        out float distance))
                    {
                        noBallInHole = false;
                        break;
                    }
                }
            }

            if (allPlayersExceededShots && noBallInHole)
            {
                // Game Over
                if (menuController == null)
                {
                    menuController = GameObject.Find("Canvas").GetComponent<MenuController>();
                }

                if (menuController != null)
                {
                    menuController.LoseGame();
                }

                foreach (var player in players)
                {
                    player.gameObject.SetActive(false);
                }
            }
            else
            {
                // Ha nem vesztettünk, akkor körváltás
                SwapTurns();
            }
        }
    }
    void FixedUpdate()
    {
        if (rb.linearVelocity.magnitude < stopVelocity)
        {
            Stop();
        }
    }

    private void OnTriggerEnter(Collider other)
    {
        if (other.CompareTag("Hole") && !HasCompletedHole)
        {
            HasCompletedHole = true;
            gameObject.SetActive(false); // Hide this ball if desired
            CheckShowScoreboard();
        }
    }

    // Keep the existing logic, but modify Stop() to prevent duplicate win conditions
    private void Stop()
    {
        rb.linearVelocity = Vector3.zero;
        rb.angularVelocity = Vector3.zero;
        isIdle = true;

        if (IsGrounded())
        {
            lastValidPosition = transform.position;
        }

        // Ha minden golyó megállt, akkor ellenõrizzük a lose condition-t
        if (AreBothBallsStopped())
        {
            CheckLoseOrNextTurn();
        }
    }
    void CheckShowScoreboard()
    {
        var players = FindObjectsByType<PlayerController>(FindObjectsSortMode.None);
        bool allDone = players.All(p => p.HasCompletedHole || p.shotCount >= 13);

        if (allDone)
        {
            if (menuController == null)
                menuController = GameObject.Find("Canvas").GetComponent<MenuController>();
            menuController.ShowScoreboard();
        }
    }

    private bool IsGrounded()
    {
        return Physics.Raycast(transform.position, Vector3.down, 0.6f);
    }

    void Update()
    {
        if (transform.position.y < -10)
        {
            Respawn();
        }

        // ball color correct
        MeshRenderer meshRenderer = GetComponent<MeshRenderer>();
        Color currentColor = meshRenderer.material.GetColor("_BaseColor");
        Color correctColor = playerIndex == 0 ? PLAYER_1_COLOR : PLAYER_2_COLOR;

        if (currentColor != correctColor)
        {
            meshRenderer.material.SetColor("_BaseColor", correctColor);
            meshRenderer.material.SetColor("_EmissionColor", correctColor);
        }

        if (isMyTurn)
        {
            meshRenderer.material.SetFloat("_EmissionIntensity", 1f);
        }
        else
        {
            meshRenderer.material.SetFloat("_EmissionIntensity", 0f);
        }

        if (isAiming)
        {
            ProcessAim();
        }
    }

    private void OnCollisionEnter(Collision collision)
    {
        if (rb.linearVelocity.magnitude > MIN_BOUNCE_SPEED)
        {
            Vector3 normal = collision.contacts[0].normal;
            // copy prediction
            Vector3 newVelocity = CalculateBounceVelocity(rb.linearVelocity, normal);
            rb.linearVelocity = newVelocity;
            rb.position += normal * 0.01f;
        }
    }
    private Vector3 CalculateInitialVelocity(Vector3 direction, float power)
    {
        float ballMass = rb.mass;
        Vector3 flatDirection = new Vector3(direction.x, 0f, direction.z).normalized;
        float powerMultiplier = SHOT_POWER / ballMass / 2f;
        return flatDirection * power * powerMultiplier;
        // Remove vertical launch, only ground shots.
    }
    private Vector3 CalculateArcPoint(Vector3 start, Vector3 velocity, float time)
    {
        // Use the full velocity vector and gravity for ramps/slopes
        return start + velocity * time + 0.5f * Physics.gravity * time * time;
    }


    void Respawn()
    {
        pop.Play();
        rb.linearVelocity = Vector3.zero;
        rb.angularVelocity = Vector3.zero;
        rb.Sleep();
        transform.position = lastValidPosition;
    }

    void EndGame()
    {
        menuController.LoseGame();
        foreach (var player in FindObjectsByType<PlayerController>(FindObjectsSortMode.None))
        {
            player.gameObject.SetActive(false);
        }
    }
}