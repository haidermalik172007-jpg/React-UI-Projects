import React from 'react'

function Ageresult({age}){
    return(
        <div className="mt-4 p-4 bg-green-100 rounded-md">
            <p className="mt-4 text-lg">
                <span className ="font-bold">{age.years}</span>years,{""}
                <span className ="font-bold">{age.months}</span>months,{""}
                <span className ="font-bold">{age.days}</span>days
            </p>
        </div>
    )
}
export default Ageresult