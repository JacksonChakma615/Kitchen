 import { BedSingle, ScrollText, UtensilsCrossed } from 'lucide-react';
import React from 'react';
 
 const States = ({odertotal}) => {
    return (
        <div className='w-11/12 mx-auto py-7  grid grid-cols-1 lg:grid-cols-3'>
            {/* total order */}
            <div className="border-4 border-dotted rounded-2xl border-primary p-5">
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <ScrollText className="animate-pulse" color="#fcb700" size={100} />
        <div className="text-xl text-center">
          Current Orders
          <h2 className="text-6xl font-bold">{0}</h2>
        </div>
      </div>
    </div>
            <div className="border-4 border-dotted rounded-2xl border-primary p-5">
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <BedSingle className="animate-pulse" color="#fcb700" size={100} />
        <div className="text-xl text-center">
          Current coking
          <h2 className="text-6xl font-bold">{odertotal}</h2>
        </div>
      </div>
    </div>
            <div className="border-4 border-dotted rounded-2xl border-primary p-5">
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <UtensilsCrossed className="animate-pulse" color="#fcb700" size={100} />
        <div className="text-xl text-center">
          Oder ready
          <h2 className="text-6xl font-bold">{0}</h2>
        </div>
      </div>
    </div>
        </div>
    );
 };
 
 export default States;