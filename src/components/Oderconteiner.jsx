import React, { use } from "react";
import States from "./States";
import OrderCard from "./card/orderCard";

const Oderconteiner = ({ promise }) => {
  const oder = use(promise);
  console.log(oder);

  return (
    <div>
      <States ordertotal={oder.length}></States>
      <section className="w-11/12 mx-auto py-10 grid   grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <h2 className="font-bold text-4xl">carent Oders</h2>
          <div className="space-y-5 ">
            {oder.map((order) => (
              <OrderCard key={order.id} order={order}></OrderCard>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">Cooking + ready Food</div>
      </section>
    </div>
  );
};

export default Oderconteiner;
