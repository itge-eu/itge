import type { CSSProperties } from "react"

const SNOWFLAKE_COUNT = 30

function ChristmasSnow() {
  return (
    <div
      className="christmas-snow"
      aria-hidden="true"
    >
      {Array.from(
        { length: SNOWFLAKE_COUNT },
        (_, index) => {
          const size = 2 + ((index * 7) % 5)
          const duration = 16 + ((index * 13) % 18)

          const style = {
            "--snow-left": `${(index * 37.7) % 100}%`,
            "--snow-size": `${size}px`,
            "--snow-duration": `${duration}s`,
            "--snow-delay": `-${(index * 3.7) % duration}s`,
            "--snow-drift": `${((index * 17) % 100) - 50}px`,
            "--snow-opacity": 0.3 + ((index * 3) % 6) / 10,
          } as CSSProperties

          return (
            <span
              key={index}
              className="christmas-snowflake"
              style={style}
            />
          )
        },
      )}
    </div>
  )
}

export default ChristmasSnow