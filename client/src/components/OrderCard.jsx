import { rupiah, finalPrice as final } from '@/api';

const Field = ({ label, value, tone = 'soft' }) => (
  <span className={`f f-${tone}`}><b>{label}:</b> {value}</span>
);

Field;

export default function OrderCard({ o, children }) {
  const statusTone = o.orderStatus === 'order placed' || o.orderStatus === 'cancelled' ? 'danger' : 'blue';
  return (<article className="line">
    <img src={o.mainImg} alt="" />
    <div><h3>{o.title}</h3>
      <p className="meta">
        {o.size && <Field label="Size" value={o.size} />}
        <Field label="Quantity" value={o.quantity} />
        <Field label="Price" value={rupiah(final(o) * o.quantity)} />
        <Field label="Payment method" value={o.paymentMethod} />
      </p>
      <p className="meta">
        {o.userId && <Field label="UserId" value={o.userId} />}
        <Field label="Name" value={o.name} />
        <Field label="Mobile" value={o.mobile} />
      </p>
      <p className="meta">
        <Field label="Ordered on" value={new Date(o.orderDate).toLocaleDateString('id-ID')} tone="blue" />
        <Field label="Address" value={o.address} tone="blue" />
        <Field label="Pincode" value={o.pincode} tone="blue" />
      </p>
      {o.note && <p className="meta"><Field label="Request" value={o.note} /></p>}
      <p className="meta"><Field label="Order status" value={o.orderStatus} tone={statusTone} /></p>
      {children}</div>
  </article>);
}
