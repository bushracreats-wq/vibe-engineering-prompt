import { useMemo, useState } from 'react'

const Icon = ({ name, className = 'h-5 w-5' }) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    chart: <><path d="M3 3v18h18"/><path d="m7 16 4-4 3 3 5-7"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>,
    courses: <><path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M7 9.5V15c0 1.7 2.2 3 5 3s5-1.3 5-3V9.5"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-1.42 1.42-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V20h-2v-.08a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06-1.42-1.42.06-.06A1.65 1.65 0 0 0 9.6 15a1.65 1.65 0 0 0-1.51-1H8v-2h.09A1.65 1.65 0 0 0 9.6 11a1.65 1.65 0 0 0-.33-1.82l-.06-.06L10.63 7.7l.06.06A1.65 1.65 0 0 0 12.5 7.43 1.65 1.65 0 0 0 13.5 6V5h2v1a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06 1.42 1.42-.06.06A1.65 1.65 0 0 0 19.4 11a1.65 1.65 0 0 0 1.51 1H21v2h-.09A1.65 1.65 0 0 0 19.4 15Z"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    filter: <><path d="M4 5h16M7 12h10M10 19h4"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    dots: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>{paths[name]}</svg>
}

const initialStudents = [
  { id: 'STU-2401', name: 'Olivia Martin', email: 'olivia.martin@university.edu', program: 'Computer Science', year: '3rd Year', status: 'Active', avatar: 'OM', color: 'bg-violet-100 text-violet-700' },
  { id: 'STU-2402', name: 'Jackson Lee', email: 'jackson.lee@university.edu', program: 'Business Administration', year: '2nd Year', status: 'Active', avatar: 'JL', color: 'bg-blue-100 text-blue-700' },
  { id: 'STU-2403', name: 'Sophia Brown', email: 'sophia.brown@university.edu', program: 'Biomedical Science', year: '4th Year', status: 'On Leave', avatar: 'SB', color: 'bg-emerald-100 text-emerald-700' },
  { id: 'STU-2404', name: 'Noah Wilson', email: 'noah.wilson@university.edu', program: 'Mechanical Engineering', year: '1st Year', status: 'Active', avatar: 'NW', color: 'bg-orange-100 text-orange-700' },
  { id: 'STU-2405', name: 'Emma Davis', email: 'emma.davis@university.edu', program: 'Psychology', year: '3rd Year', status: 'Inactive', avatar: 'ED', color: 'bg-pink-100 text-pink-700' },
]

const navItems = [
  ['grid', 'Overview'],
  ['users', 'Students'],
  ['chart', 'Performance'],
  ['calendar', 'Schedule'],
  ['courses', 'Courses'],
]

function StatCard({ title, value, change, icon, tone }) {
  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.02)]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}>
          <Icon name={icon} className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-4 text-xs font-medium text-emerald-600">{change} <span className="font-normal text-slate-400">from last month</span></p>
    </article>
  )
}

function App() {
  const [students, setStudents] = useState(initialStudents)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)

  const filteredStudents = useMemo(() => students.filter((student) => {
    const matchesSearch = `${student.name} ${student.email} ${student.program}`.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === 'All' || student.status === statusFilter
    return matchesSearch && matchesStatus
  }), [students, search, statusFilter])

  const addStudent = (event) => {
    event.preventEvent?.()
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = form.get('name').trim()
    if (!name) return
    const newStudent = {
      id: `STU-${2411 + students.length - initialStudents.length}`,
      name,
      email: form.get('email').trim(),
      program: form.get('program'),
      year: form.get('year'),
      status: 'Active',
      avatar: name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase(),
      color: 'bg-indigo-100 text-indigo-700',
    }
    setStudents((current) => [newStudent, ...current])
    setShowModal(false)
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800">
      {mobileNav && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" onClick={() => setMobileNav(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${mobileNav ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-20 items-center px-7">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <span className="text-lg font-bold">S</span>
          </div>
          <div className="ml-3">
            <p className="font-bold tracking-tight text-slate-900">StudentHub</p>
            <p className="text-xs text-slate-400">University Portal</p>
          </div>
        </div>
        <nav className="mt-3 flex-1 px-4">
          {navItems.map(([icon, label], index) => (
            <button key={label} className={`mb-1 flex w-full items-center rounded-xl px-4 py-3 text-sm font-medium transition ${index === 1 ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
              <Icon name={icon} className="mr-3 h-5 w-5" />
              {label}
              {index === 1 && <span className="ml-auto rounded-md bg-indigo-600 px-2 py-0.5 text-[10px] text-white">{students.length}</span>}
            </button>
          ))}
        </nav>
        <div className="border-t border-slate-100 p-4">
          <button className="mb-2 flex w-full items-center rounded-xl px-4 py-3 text-sm font-medium text-slate-500 hover:bg-slate-50">
            <Icon name="settings" className="mr-3 h-5 w-5" />Settings
          </button>
          <div className="flex items-center rounded-xl bg-slate-50 p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-white">AD</div>
            <div className="ml-3 min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">Alex Morgan</p>
              <p className="text-xs text-slate-400">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200/80 bg-white/95 px-5 backdrop-blur sm:px-8">
          <button aria-label="Open menu" className="mr-3 rounded-lg p-2 text-slate-600 lg:hidden" onClick={() => setMobileNav(true)}>
            <span className="block h-0.5 w-5 bg-current shadow-[0_-6px_0_currentColor,0_6px_0_currentColor]" />
          </button>
          <div className="hidden w-full max-w-md items-center sm:flex">
            <div className="relative w-full">
              <Icon name="search" className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students..." className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-50" />
            </div>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button aria-label="Notifications" className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50">
              <Icon name="bell" className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-indigo-500" />
            </button>
            <button onClick={() => setShowModal(true)} className="flex h-10 items-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700">
              <Icon name="plus" className="mr-2 h-4 w-4" /> <span className="hidden sm:inline">Add Student</span>
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-[1440px] p-5 sm:p-8">
          <div className="mb-7">
            <p className="text-sm text-slate-400">Monday, December 1</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Student Overview</h1>
          </div>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard title="Total Students" value={students.length.toString().padStart(1, '0')} change="+12.5%" icon="users" tone="bg-indigo-50 text-indigo-600" />
            <StatCard title="Active Students" value={String(students.filter((student) => student.status === 'Active').length)} change="+8.2%" icon="chart" tone="bg-emerald-50 text-emerald-600" />
            <StatCard title="Courses" value="24" change="+4.0%" icon="courses" tone="bg-orange-50 text-orange-600" />
            <StatCard title="Average Attendance" value="94.8%" change="+2.1%" icon="calendar" tone="bg-violet-50 text-violet-600" />
          </section>

          <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
            <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <h2 className="text-base font-bold text-slate-900">Student Directory</h2>
                <p className="mt-1 text-xs text-slate-400">Manage and review registered students</p>
              </div>
              <div className="flex gap-2">
                <div className="sm:hidden relative flex-1">
                  <Icon name="search" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search..." className="h-10 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-sm outline-none" />
                </div>
                <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none">
                  <option>All</option>
                  <option>Active</option>
                  <option>On Leave</option>
                  <option>Inactive</option>
                </select>
                <button aria-label="Filter" className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50">
                  <Icon name="filter" className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/60 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <th className="px-6 py-3.5">Student</th>
                    <th className="px-4 py-3.5">Student ID</th>
                    <th className="px-4 py-3.5">Program</th>
                    <th className="px-4 py-3.5">Year</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${student.color}`}>{student.avatar}</div>
                          <div className="ml-3">
                            <p className="text-sm font-semibold text-slate-800">{student.name}</p>
                            <p className="mt-0.5 text-xs text-slate-400">{student.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-500">{student.id}</td>
                      <td className="px-4 py-4 text-sm text-slate-600">{student.program}</td>
                      <td className="px-4 py-4 text-sm text-slate-500">{student.year}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${student.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : student.status === 'On Leave' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>{student.status}</span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button aria-label={`Actions for ${student.name}`} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><Icon name="dots" className="h-5 w-5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredStudents.length === 0 && <div className="py-12 text-center text-sm text-slate-400">No students match your search.</div>}
            </div>
          </section>
        </div>
      </main>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" role="dialog" aria-modal="true" aria-labelledby="add-student-title">
          <form onSubmit={addStudent} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 id="add-student-title" className="text-lg font-bold text-slate-900">Add a student</h2>
              <button type="button" onClick={() => setShowModal(false)} className="h-8 w-8 rounded-lg text-xl text-slate-400 hover:bg-slate-100" aria-label="Close">×</button>
            </div>
            <div className="mt-5 space-y-4">
              <label className="block text-sm font-medium text-slate-700">Full name<input required name="name" className="mt-1 h-11 w-full rounded-lg border border-slate-200 px-3 outline-none focus:border-indigo-400" /></label>
              <label className="block text-sm font-medium text-slate-700">Email<input required type="email" name="email" className="mt-1 h-11 w-full rounded-lg border border-slate-200 px-3 outline-none focus:border-indigo-400" /></label>
              <label className="block text-sm font-medium text-slate-700">Program<select name="program" className="mt-1 h-11 w-full rounded-lg border border-slate-200 px-3 outline-none focus:border-indigo-400"><option>Computer Science</option><option>Business Administration</option><option>Biomedical Science</option><option>Mechanical Engineering</option><option>Psychology</option></select></label>
              <label className="block text-sm font-medium text-slate-700">Year<select name="year" className="mt-1 h-11 w-full rounded-lg border border-slate-200 px-3 outline-none focus:border-indigo-400"><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option></select></label>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setShowModal(false)} className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600">Cancel</button>
              <button type="submit" className="h-10 rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white">Add Student</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default App
