import {useEffect, useState} from 'react'

// Cada montaje o reintento pertenece a una sola consulta.
export default function useRemote(load, id) {
  const [result, setResult] = useState({status: 'loading'})
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let active = true
    load(id).then(
      data => { if (active) setResult({status: 'ready', data}) },
      () => { if (active) setResult({status: 'error'}) }
    )
    return () => { active = false }
  }, [load, id, attempt])
  function retry() {
    setResult({status: 'loading'})
    setAttempt(value => value + 1)
  }
  return {...result, retry}
}
