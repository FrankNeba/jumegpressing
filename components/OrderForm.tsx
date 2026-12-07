"use client";
import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

const services = ["Washing", "Ironing", "Dry cleaning", "Wedding gown or occasion dress", "Blankets, bed covers or blinds", "Carpets", "Large-scale laundry", "Other"];

export default function OrderForm() {
  const [f, setF] = useState({ name: "", service: services[0], speed: "Normal (3 to 5 working days)", mode: "I will drop off", where: "", note: "" });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const needsWhere = f.mode !== "I will drop off";

  const send = (e: FormEvent) => {
    e.preventDefault();
    const msg = [`Hello Jumeg Pressing, my name is ${f.name}.`, `Service: ${f.service}`, `Turnaround: ${f.speed}`, needsWhere ? `${f.mode}. Location: ${f.where}` : f.mode, f.note].filter(Boolean).join("\n");
    window.open(`https://wa.me/${site.whatsapp[0].number}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <form className="form" onSubmit={send}>
      <label>Your name<input required value={f.name} onChange={set("name")} autoComplete="name" /></label>
      <label>Service<select value={f.service} onChange={set("service")}>{services.map((o) => <option key={o}>{o}</option>)}</select></label>
      <label>Turnaround
        <select value={f.speed} onChange={set("speed")}>
          <option>Normal (3 to 5 working days)</option>
          <option>Express (6 to 24 hours)</option>
        </select>
      </label>
      <label>Drop-off or pickup
        <select value={f.mode} onChange={set("mode")}>
          <option>I will drop off</option><option>Please pick up</option><option>Please deliver</option>
        </select>
      </label>
      {needsWhere && <label>Your location<input required value={f.where} onChange={set("where")} placeholder="Neighbourhood and landmark" /></label>}
      <label>Details (optional)<textarea rows={3} value={f.note} onChange={set("note")} placeholder="Items and quantity" /></label>
      <button className="btn" type="submit">Send order on WhatsApp</button>
    </form>
  );
}
