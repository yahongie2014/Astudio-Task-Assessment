/**
 * Gets a nested value from an object using dot notation
 * @param {Object} row - The object to extract value from
 * @param {string} accessor - Dot notation path (e.g., "user.address.city")
 * @returns {any} The value at the path or undefined
 */
export function getValue(row, accessor) {
  if (!accessor || !row) return undefined;

  const parts = accessor.split(".");
  let val = row;

  for (const p of parts) {
    if (val == null) return undefined;
    val = val[p];
  }

  return val;
}

/**
 * Renders a cell value with appropriate formatting
 * @param {Object} row - The data row
 * @param {string} accessor - The accessor path
 * @returns {JSX.Element|string} Rendered cell content
 */
export function renderCell(row, accessor) {
  const val = getValue(row, accessor);

  if (val == null) return <span className="text-muted">—</span>;

  if (
    typeof val === "string" &&
    (accessor.toLowerCase().includes("image") ||
      accessor.toLowerCase().includes("thumbnail") ||
      val.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i) ||
      val.startsWith("http"))
  ) {
    return (
      <img
        src={val}
        alt=""
        loading="lazy"
        style={{
          maxWidth: 100,
          maxHeight: 60,
          objectFit: "cover",
          borderRadius: 4,
        }}
        onError={(e) => {
          e.target.style.display = "none";
        }}
      />
    );
  }

  if (Array.isArray(val)) {
    const isImageArray = val.every(
      (item) =>
        typeof item === "string" &&
        (item.startsWith("http") || item.match(/\.(jpg|jpeg|png|gif|webp)$/i))
    );

    if (isImageArray) {
      return (
        <div className="d-flex flex-wrap gap-1">
          {val.slice(0, 3).map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              loading="lazy"
              style={{
                maxWidth: 60,
                maxHeight: 40,
                objectFit: "cover",
                borderRadius: 4,
              }}
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          ))}
          {val.length > 3 && (
            <span className="badge bg-secondary align-self-center">
              +{val.length - 3}
            </span>
          )}
        </div>
      );
    }

    return (
      <span className="text-muted" title={JSON.stringify(val)}>
        [{val.length} items]
      </span>
    );
  }

  if (typeof val === "object") {
    if (val.name) return String(val.name);
    if (val.title) return String(val.title);

    try {
      const s = JSON.stringify(val);
      return (
        <span
          className="text-muted font-monospace"
          style={{ fontSize: "0.85rem" }}
        >
          {s.length > 80 ? s.slice(0, 77) + "…" : s}
        </span>
      );
    } catch {
      return <span className="text-muted">[Object]</span>;
    }
  }

  // Handle booleans
  if (typeof val === "boolean") {
    return (
      <span className={`badge ${val ? "bg-success" : "bg-secondary"}`}>
        {val ? "Yes" : "No"}
      </span>
    );
  }

  if (typeof val === "number") {
    if (
      accessor.toLowerCase().includes("price") ||
      accessor.toLowerCase().includes("cost")
    ) {
      return <span className="text-success fw-bold">${val.toFixed(2)}</span>;
    }

    if (accessor.toLowerCase().includes("rating")) {
      return <span>{val.toFixed(1)} ⭐</span>;
    }

    if (
      accessor.toLowerCase().includes("percent") ||
      accessor.toLowerCase().includes("discount")
    ) {
      return <span className="text-danger">{val.toFixed(1)}%</span>;
    }

    return val.toLocaleString();
  }

  const txt = String(val);

  if (txt.length > 120) {
    return <span title={txt}>{txt.slice(0, 117)}…</span>;
  }

  return txt;
}
