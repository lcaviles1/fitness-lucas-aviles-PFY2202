import {useState} from 'react'
import {getCatalog, getDetail} from './api'
import {planKey, readPlan} from './plan'
import useRemote from './useRemote'

function RemoteState({remote, label}) {
  if (remote.status === 'loading') return <p role="status">Cargando {label}…</p>
  return <div role="alert"><p>No se pudo cargar {label}.</p><button onClick={remote.retry}>Reintentar</button></div>
}

function Detail({workout, added, add, close}) {
  const remote = useRemote(getDetail, workout.id)
  return <section className="detail" aria-label={'Detalle de ' + workout.title}>
    <div className="section-head"><h3>{workout.title}</h3><button onClick={close}>Cerrar detalle</button></div>
    {remote.status !== 'ready' ? <RemoteState remote={remote} label="el detalle" /> : <>
      <p>{workout.duration} min · {remote.data.calories} kcal estimadas</p>
      <ul>{remote.data.exercises.map(ex => <li key={ex.name}>{ex.name} <strong>{ex.prescription}</strong></li>)}</ul>
      <button className="primary" disabled={added} onClick={() => add(workout)}>{added ? 'Agregado al plan' : 'Agregar a mi plan'}</button>
    </>}
  </section>
}

function Catalog({plan, add}) {
  const remote = useRemote(getCatalog)
  const [category, setCategory] = useState('Todas')
  const [selected, select] = useState(null)
  if (remote.status !== 'ready') return <RemoteState remote={remote} label="el catálogo" />
  const categories = ['Todas', ...new Set(remote.data.map(item => item.category))]
  return <>
    <div className="section-head"><h2>Entrenamientos</h2><label>Categoría <select value={category} onChange={event => {
      setCategory(event.target.value)
      select(null)
    }}>{categories.map(value => <option key={value}>{value}</option>)}</select></label></div>
    {remote.data.length === 0 && <p>No hay entrenamientos disponibles.</p>}
    <div className="grid">{remote.data.filter(item => category === 'Todas' || item.category === category).map(item =>
      <article key={item.id}>
        <div className="meta"><span>{item.category}</span><span>{item.duration} min</span></div>
        <h3>{item.title}</h3>
        <button aria-expanded={selected?.id === item.id} aria-label={'Ver detalle de ' + item.title} onClick={() => select(item)}>Ver detalle ↗</button>
        {selected?.id === item.id && <Detail key={item.id} workout={item} add={add}
          added={plan.some(entry => entry.id === item.id)} close={() => select(null)} />}
      </article>)}</div>
  </>
}

export default function App() {
  const [page, setPage] = useState('Catálogo')
  const [plan, setPlan] = useState(readPlan)
  const [warning, setWarning] = useState('')
  function save(next) {
    setPlan(next)
    try {
      localStorage.setItem(planKey, JSON.stringify(next))
      setWarning('')
    } catch {
      setWarning('Tu plan estará disponible solo durante esta sesión.')
    }
  }
  const completed = plan.filter(item => item.done).length
  return <>
    <header><div className="bar"><a className="brand" href="#inicio" onClick={() => setPage('Catálogo')}>Vuelta<span>↗</span></a>
      <nav aria-label="Principal">{['Catálogo', 'Mi plan'].map(name =>
        <button key={name} aria-current={page === name ? 'page' : undefined} onClick={() => setPage(name)}>{name}</button>)}</nav></div></header>
    <main id="inicio"><div className="hero"><div><p className="eyebrow">DIARIO DE ENTRENAMIENTO</p><h1>{page === 'Catálogo' ? 'Encuentra tu sesión.' : 'Mi plan de ejercicio.'}</h1></div>
      <div className="track" aria-hidden="true"><i/><i/><i/><i/></div></div>
      {warning && <p role="alert">{warning}</p>}
      {page === 'Catálogo' ? <Catalog plan={plan} add={item => save([...plan, {id: item.id, title: item.title, done: false}])} /> :
        <section><div className="section-head"><h2>Mis sesiones</h2><span>{completed} de {plan.length} completadas</span></div>
          {plan.length === 0 && <p>Tu plan está vacío. Elige una sesión en el catálogo para comenzar.</p>}
          {plan.map(item => <article className="session" key={item.id}><div><p className="eyebrow">{item.done ? 'COMPLETADA' : 'PENDIENTE'}</p><h3>{item.title}</h3></div>
            <div className="actions"><button onClick={() => save(plan.map(entry => entry.id === item.id ? {...entry, done: !entry.done} : entry))}>
              {item.done ? 'Volver a pendiente' : 'Marcar completada'}</button>
              <button onClick={() => save(plan.filter(entry => entry.id !== item.id))}>Quitar</button></div></article>)}
        </section>}
    </main></>
}
