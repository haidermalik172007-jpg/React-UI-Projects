import React, { useState } from 'react'

function App() {

  const [day, setDay] = useState("")
  const [month, setMonth] = useState("")
  const [year, setYear] = useState("")

  const [age, setAge] = useState({
    years: "--",
    months: "--",
    days: "--"
  })

  const calculateAge = () => {

    if (!day || !month || !year) return

    const birthDate = new Date(year, month - 1, day)
    const today = new Date()

    let years = today.getFullYear() - birthDate.getFullYear()
    let months = today.getMonth() - birthDate.getMonth()
    let days = today.getDate() - birthDate.getDate()

    if (days < 0) {
      months--
      days += 30
    }

    if (months < 0) {
      years--
      months += 12
    }

    setAge({
      years,
      months,
      days
    })
  }

  return (
    <div className="h-screen bg-gray-100 flex justify-center items-center p-4">

      <div className="bg-white p-10 rounded-2xl">

        <div className="text-center">

          {/* Inputs */}
          <div className="flex gap-4">

            <div className="mb-4">
              <h1 className="font-bold">Day</h1>
              <input
                type="number"
                placeholder="DD"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                className="w-full h-10 text-center rounded-md border-2 border-gray-400"
              />
            </div>

            <div className="mb-4">
              <h1 className="font-bold">Month</h1>
              <input
                type="number"
                placeholder="MM"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full h-10 text-center rounded-md border-2 border-gray-400"
              />
            </div>

            <div className="mb-4">
              <h1 className="font-bold">Year</h1>
              <input
                type="number"
                placeholder="YYYY"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full h-10 text-center rounded-md border-2 border-gray-400"
              />
            </div>

          </div>

          {/* Button */}
          <button
  onClick={calculateAge}
  className="fixed right-5 top-1/2 -translate-y-1/2
  w-20 h-20 rounded-full bg-purple-600 flex items-center justify-center
  shadow-lg transition-all duration-300 hover:-translate-x-2"
>
  <span className="text-white text-4xl">⌄</span>
</button>
          <hr className="my-6" />

          {/* Output */}
          <h2 className="font-bold text-4xl">
            <span className="text-purple-800">{age.years}</span> Years
          </h2>

          <h2 className="font-bold text-4xl">
            <span className="text-purple-800">{age.months}</span> Months
          </h2>

          <h2 className="font-bold text-4xl">
            <span className="text-purple-800">{age.days}</span> Days
          </h2>

        </div>

      </div>

    </div>
  )
}

export default App