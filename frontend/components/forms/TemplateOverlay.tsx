type TemplateOverlayField = {
  id: string
  value: string
  x: number
  y: number
  width: number
  fontSize: number
  align?: "right" | "center" | "left"
  weight?: "normal" | "medium" | "semibold" | "bold"
}

type Props = {
  previewWidth: number
  fields: TemplateOverlayField[]
  selectedFieldId?: string | null
  onSelectField?: (fieldId: string) => void
  calibrationMode?: boolean
}

export function TemplateOverlay({
  previewWidth,
  fields,
  selectedFieldId,
  onSelectField,
  calibrationMode = false,
}: Props) {
  return (
    <div className="absolute inset-0 select-none">
      {fields.map((field) => {
        if (!field.value.trim()) return null

        const isSelected = selectedFieldId === field.id

        if (!calibrationMode) {
          return (
            <div
              key={field.id}
              className="absolute text-black leading-none"
              style={{
                right: `${previewWidth - field.x - field.width}px`,
                top: `${field.y}px`,
                width: `${field.width}px`,
                fontSize: `${field.fontSize}px`,
                textAlign: field.align ?? "right",
                fontWeight:
                  field.weight === "bold"
                    ? 700
                    : field.weight === "semibold"
                      ? 600
                      : field.weight === "medium"
                        ? 500
                        : 400,
              }}
            >
              {field.value}
            </div>
          )
        }

        return (
          <button
            key={field.id}
            type="button"
            onClick={() => onSelectField?.(field.id)}
            className={`absolute text-black leading-none ${
              isSelected
                ? "border-2 border-blue-600 bg-blue-100/30"
                : "border border-red-500/70 bg-red-100/20"
            }`}
            style={{
              right: `${previewWidth - field.x - field.width}px`,
              top: `${field.y}px`,
              width: `${field.width}px`,
              fontSize: `${field.fontSize}px`,
              textAlign: field.align ?? "right",
              fontWeight:
                field.weight === "bold"
                  ? 700
                  : field.weight === "semibold"
                    ? 600
                    : field.weight === "medium"
                      ? 500
                      : 400,
            }}
          >
            {field.value}
          </button>
        )
      })}
    </div>
  )
}
