import Link from "next/link";
import OrderForm from "@/components/OrderForm";
import { steps } from "@/lib/site";

type Props = {
  isHome?: boolean;
};

export default function DeliverySection({ isHome = false }: Props) {
  return (
    <section id="delivery" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="kicker">Pickup, Delivery &amp; Orders</p>
            <h2>How it works &amp; place an order</h2>
            <p className="sec-sub">
              We collect and return your laundry across all of Bamenda and Bambili, and accept laundry sent from other towns.
            </p>
          </div>
          {isHome && (
            <Link className="btn ghost small" href="/delivery">
              Open Pickup &amp; Delivery Page
            </Link>
          )}
        </div>

        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="two" style={{ marginTop: "2.5rem" }}>
          <div>
            <h3>Coverage, fees &amp; payment</h3>
            <p>
              Whether you drop off at our shop on Ghana Street in Nkwen or request pickup at home, school, or your office, we keep the process simple and transparent.
            </p>
            <ul className="policy" style={{ marginTop: "1rem" }}>
              <li>Delivery across all of Bamenda and Bambili, starting from 500 frs depending on location.</li>
              <li>Free pickup and delivery for regular and long-term customers.</li>
              <li>Customers from other towns can also send laundry to us.</li>
              <li>We accept both cash and mobile money.</li>
              <li>Uncollected clothes are covered for 6 days after the agreed delivery date.</li>
            </ul>
            <p className="note-box">
              Need an urgent turnaround? Choose Express service (6 to 24 hours) in the order form or mention it on WhatsApp.
            </p>
          </div>

          <div className="panel">
            <h3>Place an order</h3>
            <p className="sec-sub">
              Fill in the form below and we will open WhatsApp with your order details ready to send.
            </p>
            <OrderForm />
          </div>
        </div>
      </div>
    </section>
  );
}
