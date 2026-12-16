import { useMemo, useState } from 'react'
import { ArrowUpRight, Plus, Search, Tags, Upload } from 'lucide-react'
import type { DesignTemplate, Product } from '../../types'
import DesignLabelSvg from './DesignLabelSvg'

const editedDate = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' })
const dimensions = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 })

interface Props {
  designs: DesignTemplate[]
  sampleProduct: Partial<Product>
  loading: boolean
  listError: string
  actionError: string
  pending: boolean
  onRetry: () => void
  onOpen: (design: DesignTemplate) => void
  onNew: () => void
  onImport: () => void
}

export default function DesignGallery({
  designs, sampleProduct, loading, listError, actionError, pending, onRetry, onOpen, onNew, onImport,
}: Props): JSX.Element {
  const [search, setSearch] = useState('')
  const query = search.trim().toLocaleLowerCase()
  const visibleDesigns = useMemo(() => designs
    .map((design) => ({ design, editedAt: Date.parse(design.updatedAt) || 0 }))
    .filter(({ design }) => design.name.toLocaleLowerCase().includes(query))
    .sort((a, b) => b.editedAt - a.editedAt || a.design.name.localeCompare(b.design.name)), [designs, query])

  return (
    <section className="screen design-gallery" aria-labelledby="design-gallery-heading">
      <header className="design-gallery-header">
        <div>
          <h1 id="design-gallery-heading">Label designs</h1>
          {!loading && !listError && (
            <p>{designs.length} saved {designs.length === 1 ? 'design' : 'designs'}</p>
          )}
        </div>
        <div className="design-gallery-actions">
          <button type="button" className="btn-outline" disabled={loading || pending} onClick={onImport}>
            <Upload size={16} /> Import design
          </button>
          <button type="button" className="btn-primary" disabled={loading || pending} onClick={onNew}>
            <Plus size={17} /> New design
          </button>
        </div>
      </header>

      {actionError && <p className="design-gallery-error" role="alert">{actionError}</p>}
      {loading ? (
        <p className="design-gallery-state" role="status">Loading designs…</p>
      ) : listError ? (
        <div className="design-gallery-state">
          <p role="alert">Unable to load designs. {listError}</p>
          <button type="button" className="btn-outline" disabled={pending} onClick={onRetry}>Try again</button>
        </div>
      ) : designs.length === 0 ? (
        <div className="design-gallery-state">
          <Tags size={26} aria-hidden="true" />
          <h2>No saved designs yet</h2>
          <p>Create a design or import one to get started.</p>
        </div>
      ) : (
        <>
          <label className="design-gallery-search">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">Search designs</span>
            <input type="search" className="input" placeholder="Search designs" value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
          {visibleDesigns.length === 0 ? (
            <p className="design-gallery-state" role="status">No designs match your search.</p>
          ) : (
            <ul className="design-gallery-grid">
              {visibleDesigns.map(({ design, editedAt }) => {
                const { width, height, shape = 'rectangle' } = design.canvas
                return (
                  <li key={design.id}>
                    <button type="button" className="design-gallery-card" disabled={pending} onClick={() => onOpen(design)}>
                      <span className="design-gallery-preview" aria-hidden="true">
                        <span style={{ width: `min(100%, ${Math.min(260, 140 * width / height)}px)` }}>
                          <DesignLabelSvg design={design} product={sampleProduct} />
                        </span>
                      </span>
                      <span className="design-gallery-card-body">
                        <span className="design-gallery-card-title">
                          <strong>{design.name}</strong>
                          <ArrowUpRight size={17} aria-hidden="true" />
                        </span>
                        <span className="design-gallery-metadata">
                          {editedAt
                            ? <>Edited <time dateTime={new Date(editedAt).toISOString()}>{editedDate.format(editedAt)}</time></>
                            : 'Edit date unavailable'}
                        </span>
                        <span className="design-gallery-metadata">
                          {dimensions.format(width / 72)} × {dimensions.format(height / 72)} in · {shape}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </>
      )}
    </section>
  )
}
