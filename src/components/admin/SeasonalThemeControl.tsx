import {
  useEffect,
  useState,
} from "react"

import {
  getSeasonalTheme,
  setSeasonalTheme,
  type SeasonalTheme,
} from "../../lib/siteSettings"

function SeasonalThemeControl() {
  const [
    theme,
    setTheme,
  ] =
    useState<SeasonalTheme>("none")

  const [
    loading,
    setLoading,
  ] =
    useState(true)

  const [
    saving,
    setSaving,
  ] =
    useState(false)

  const [
    error,
    setError,
  ] =
    useState<string | null>(null)

  useEffect(() => {
    let active = true

    async function loadTheme() {
      const currentTheme =
        await getSeasonalTheme()

      if (active) {
        setTheme(currentTheme)
        setLoading(false)
      }
    }

    void loadTheme()

    return () => {
      active = false
    }
  }, [])

  async function handleThemeChange(nextTheme: SeasonalTheme) {
    if (saving || nextTheme === theme) return

      setSaving(true)
      setError(null)

      try {
        await setSeasonalTheme(nextTheme)
        setTheme(nextTheme)
      } catch (err) {
        console.error("Failed to update seasonal theme:", err)
        setError("Could not update seasonal theme.")
      } finally {
        setSaving(false)
      }
    }

  return (
    <section className="mt-12">
      <h2 className="text-xl font-semibold">
        Site settings
      </h2>

      <div className="mt-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <h3 className="text-xl font-semibold">
          Seasonal theme
        </h3>

        <p className="mt-2 text-[var(--muted)]">
          Choose the seasonal appearance of the public ITGE website.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {([
            ["none", "Default ITGE"],
            ["halloween", "🎃 Halloween"],
            ["christmas", "🎄 Christmas"],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={theme === value}
              disabled={loading || saving}
              onClick={() => void handleThemeChange(value)}
              className={`rounded-xl border px-5 py-3 font-semibold transition disabled:opacity-50 ${
                theme === value
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                  : "border-[var(--border)] hover:border-[var(--accent)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {loading && <p className="mt-3">Loading…</p>}
        {saving && <p className="mt-3">Saving…</p>}
        {error && (
          <p className="mt-3 text-sm text-red-500">
            {error}
          </p>
        )}
      </div>
    </section>
  )
}

export default SeasonalThemeControl