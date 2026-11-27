import { useEffect, useState } from 'react'
import { Bug, CheckCircle2 } from 'lucide-react'
import { Button, Card } from '../components/ui'

export default function DebugLab() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('The counter has not changed yet.')

  // This effect runs whenever count changes. Check the dependency array.
  useEffect(() => {
    setMessage(`The counter changed to ${count}.`)
    console.log('DebugLab: count is now', count)
  }, [count])

  return <div className="space-y-6"><div><p className="text-sm font-semibold text-indigo-600">C3 · DEBUGGING PRACTICE</p><h1 className="mt-1 text-3xl font-bold">React debugging lab</h1><p className="mt-2 text-sm text-slate-500">Inspect component state, props and effect behaviour.</p></div><Card className="max-w-xl p-7"><div className="flex items-center gap-3"><span className="rounded-xl bg-amber-50 p-3 text-amber-700"><Bug /></span><div><h2 className="font-bold">Counter component</h2><p className="text-sm text-slate-500">Open browser DevTools → Console.</p></div></div><p className="my-7 text-center text-5xl font-bold tabular-nums">{count}</p><div className="flex justify-center gap-3"><Button variant="secondary" onClick={() => setCount(value => Math.max(0, value - 1))}>Decrease</Button><Button onClick={() => setCount(value => value + 1)}>Increase</Button></div><div className="mt-6 flex items-start gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800"><CheckCircle2 size={17} className="mt-0.5 shrink-0" />{message}</div></Card><Card className="max-w-xl p-6"><h3 className="font-bold">Debugging checklist</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600"><li>What happens if you remove <code className="rounded bg-slate-100 px-1">[count]</code> from the dependency array?</li><li>Why do we use the functional update <code className="rounded bg-slate-100 px-1">setCount(value =&gt; value + 1)</code>?</li><li>Inspect this component in React Developer Tools.</li><li>Try changing the state update and observe the UI and console.</li></ul></Card></div>
}
