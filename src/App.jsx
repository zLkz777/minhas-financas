import { useState, useMemo, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";

const TABS = ["Visão Geral", "Contas a Pagar", "Receitas & Despesas", "Dívidas"];

const initialBills = [
  { id: "b1", name: "Água, Luz e Internet", amount: 200, due: "2026-04-15", paid: false, category: "Moradia" },
  { id: "b2", name: "Celular (7/21)", amount: 270, due: "2026-04-15", paid: false, category: "Serviços" },
  { id: "b3", name: "Plano Internet Celulares", amount: 135, due: "2026-04-15", paid: false, category: "Serviços" },
  { id: "b4", name: "Academia", amount: 120, due: "2026-04-15", paid: false, category: "Saúde" },
  { id: "b5", name: "Cartão Amazon (3/6)", amount: 26.41, due: "2026-04-15", paid: false, category: "Serviços" },
  { id: "b6", name: "Cartão Amazon (3/3)", amount: 26.49, due: "2026-04-15", paid: false, category: "Serviços" },
  { id: "b7", name: "Carrefour (10/15)", amount: 45.20, due: "2026-04-15", paid: false, category: "Outros" },
  { id: "b8", name: "Carrefour (6/15)", amount: 41.93, due: "2026-04-15", paid: false, category: "Outros" },
  { id: "b9", name: "Carrefour (6/15)", amount: 15.92, due: "2026-04-15", paid: false, category: "Outros" },
  { id: "b10", name: "Carrefour (4/15)", amount: 24.50, due: "2026-04-15", paid: false, category: "Outros" },
  { id: "b11", name: "Nubank - Carta Guilherme (2/10)", amount: 100, due: "2026-04-30", paid: false, category: "Outros" },
  { id: "b12", name: "Nubank - Parcela (7/10)", amount: 36.31, due: "2026-04-30", paid: false, category: "Outros" },
  { id: "b13", name: "Nubank - Veterinário Tom (3/12)", amount: 153.92, due: "2026-04-30", paid: false, category: "Saúde" },
  { id: "b14", name: "Nubank - Ração (2/2)", amount: 84.90, due: "2026-04-30", paid: false, category: "Alimentação" },
  { id: "b15", name: "Netflix", amount: 21, due: "2026-04-30", paid: false, category: "Lazer" },
  { id: "b16", name: "Convênio dos Gatos", amount: 73, due: "2026-04-30", paid: false, category: "Saúde" },
  { id: "b17", name: "Bradesco - Kindle (5/12)", amount: 46.01, due: "2026-04-30", paid: false, category: "Lazer" },
  { id: "b18", name: "Spotify", amount: 21, due: "2026-04-30", paid: false, category: "Lazer" },
  { id: "b19", name: "Faculdade", amount: 186, due: "2026-04-30", paid: false, category: "Educação" },
  { id: "b20", name: "Curso Guilherme", amount: 136, due: "2026-04-30", paid: false, category: "Educação" },
  { id: "b21", name: "Shopee (1/5)", amount: 52.23, due: "2026-04-30", paid: false, category: "Outros" },
  { id: "b22", name: "Celular Gui (5/18)", amount: 72, due: "2026-04-30", paid: false, category: "Serviços" },
];

const initialTransactions = [
  { id: "t1", name: "Salário Bia", amount: 690, type: "receita", date: "2026-04-15", category: "Trabalho" },
  { id: "t2", name: "Salário Bia", amount: 740, type: "receita", date: "2026-04-30", category: "Trabalho" },
  { id: "t3", name: "Salário Guilherme", amount: 750, type: "receita", date: "2026-04-15", category: "Trabalho" },
  { id: "t4", name: "Salário Guilherme", amount: 840, type: "receita", date: "2026-04-30", category: "Trabalho" },
  { id: "t5", name: "Água, Luz e Internet", amount: 200, type: "despesa", date: "2026-04-15", category: "Moradia" },
  { id: "t6", name: "Celular (7/21)", amount: 270, type: "despesa", date: "2026-04-15", category: "Serviços" },
  { id: "t7", name: "Plano Internet Celulares", amount: 135, type: "despesa", date: "2026-04-15", category: "Serviços" },
  { id: "t8", name: "Academia", amount: 120, type: "despesa", date: "2026-04-15", category: "Saúde" },
  { id: "t9", name: "Cartão Amazon (3/6)", amount: 26.41, type: "despesa", date: "2026-04-15", category: "Serviços" },
  { id: "t10", name: "Cartão Amazon (3/3)", amount: 26.49, type: "despesa", date: "2026-04-15", category: "Serviços" },
  { id: "t11", name: "Carrefour (10/15)", amount: 45.20, type: "despesa", date: "2026-04-15", category: "Outros" },
  { id: "t12", name: "Carrefour (6/15)", amount: 41.93, type: "despesa", date: "2026-04-15", category: "Outros" },
  { id: "t13", name: "Carrefour (6/15)", amount: 15.92, type: "despesa", date: "2026-04-15", category: "Outros" },
  { id: "t14", name: "Carrefour (4/15)", amount: 24.50, type: "despesa", date: "2026-04-15", category: "Outros" },
  { id: "t15", name: "Nubank - Carta Guilherme (2/10)", amount: 100, type: "despesa", date: "2026-04-30", category: "Outros" },
  { id: "t16", name: "Nubank - Parcela (7/10)", amount: 36.31, type: "despesa", date: "2026-04-30", category: "Outros" },
  { id: "t17", name: "Nubank - Veterinário Tom (3/12)", amount: 153.92, type: "despesa", date: "2026-04-30", category: "Saúde" },
  { id: "t18", name: "Nubank - Ração (2/2)", amount: 84.90, type: "despesa", date: "2026-04-30", category: "Alimentação" },
  { id: "t19", name: "Netflix", amount: 21, type: "despesa", date: "2026-04-30", category: "Lazer" },
  { id: "t20", name: "Convênio dos Gatos", amount: 73, type: "despesa", date: "2026-04-30", category: "Saúde" },
  { id: "t21", name: "Bradesco - Kindle (5/12)", amount: 46.01, type: "despesa", date: "2026-04-30", category: "Lazer" },
  { id: "t22", name: "Spotify", amount: 21, type: "despesa", date: "2026-04-30", category: "Lazer" },
  { id: "t23", name: "Faculdade", amount: 186, type: "despesa", date: "2026-04-30", category: "Educação" },
  { id: "t24", name: "Curso Guilherme", amount: 136, type: "despesa", date: "2026-04-30", category: "Educação" },
  { id: "t25", name: "Shopee (1/5)", amount: 52.23, type: "despesa", date: "2026-04-30", category: "Outros" },
  { id: "t26", name: "Celular Guilherme (5/18)", amount: 72, type: "despesa", date: "2026-04-30", category: "Serviços" },
];

const initialDebts = [
  { id: "d1", name: "Carrefour - total parcelado", total: (45.20 + 41.93 + 15.92 + 24.50) * 15, paid: (45.20 * 9 + 41.93 * 9 + 15.92 * 9 + 24.50 * 11), interest: 0 },
  { id: "d2", name: "Nubank - Carta Guilherme", total: 100 * 10, paid: 100 * 1, interest: 0 },
  { id: "d3", name: "Nubank - Parcela", total: 36.31 * 10, paid: 36.31 * 6, interest: 0 },
  { id: "d4", name: "Nubank - Veterinário Tom", total: 153.92 * 12, paid: 153.92 * 2, interest: 0 },
  { id: "d5", name: "Bradesco - Kindle", total: 46.01 * 12, paid: 46.01 * 4, interest: 0 },
  { id: "d6", name: "Shopee", total: 52.23 * 5, paid: 0, interest: 0 },
  { id: "d7", name: "Celular Guilherme", total: 72 * 18, paid: 72 * 4, interest: 0 },
  { id: "d8", name: "Cartão Amazon (lote 1)", total: 26.41 * 6, paid: 26.41 * 2, interest: 0 },
  { id: "d9", name: "Cartão Amazon (lote 2)", total: 26.49 * 3, paid: 0, interest: 0 },
];

const fmt = (v) => Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const categories = ["Moradia", "Alimentação", "Saúde", "Serviços", "Transporte", "Lazer", "Trabalho", "Educação", "Outros"];

async function saveItem(colName, item) {
  await setDoc(doc(db, colName, String(item.id)), item);
}

async function removeItem(colName, id) {
  await deleteDoc(doc(db, colName, String(id)));
}

export default function App() {
  const [tab, setTab] = useState(0);
  const [bills, setBills] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [debts, setDebts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeded, setSeeded] = useState(false);

  const [newBill, setNewBill] = useState({ name: "", amount: "", due: "", category: "Moradia" });
  const [showBillForm, setShowBillForm] = useState(false);
  const [newTx, setNewTx] = useState({ name: "", amount: "", type: "despesa", date: "", category: "Alimentação" });
  const [showTxForm, setShowTxForm] = useState(false);
  const [newDebt, setNewDebt] = useState({ name: "", total: "", paid: "", interest: "" });
  const [showDebtForm, setShowDebtForm] = useState(false);
  const [payDebtId, setPayDebtId] = useState(null);
  const [payAmount, setPayAmount] = useState("");
  const [toast, setToast] = useState("");

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  }

  useEffect(() => {
    let count = 0;
    const done = () => { count++; if (count === 3) setLoading(false); };

    const u1 = onSnapshot(collection(db, "bills"), snap => {
      setBills(snap.docs.map(d => d.data()));
      done();
    });
    const u2 = onSnapshot(collection(db, "transactions"), snap => {
      setTransactions(snap.docs.map(d => d.data()));
      done();
    });
    const u3 = onSnapshot(collection(db, "debts"), snap => {
      setDebts(snap.docs.map(d => d.data()));
      done();
    });

    return () => { u1(); u2(); u3(); };
  }, []);

  // Popula dados iniciais se banco estiver vazio
  useEffect(() => {
    if (loading || seeded) return;
    if (bills.length === 0 && transactions.length === 0 && debts.length === 0) {
      setSeeded(true);
      initialBills.forEach(b => saveItem("bills", b));
      initialTransactions.forEach(t => saveItem("transactions", t));
      initialDebts.forEach(d => saveItem("debts", d));
    }
  }, [loading, bills, transactions, debts, seeded]);

  const totalReceitas = useMemo(() => transactions.filter(t => t.type === "receita").reduce((a, t) => a + Number(t.amount), 0), [transactions]);
  const totalDespesas = useMemo(() => transactions.filter(t => t.type === "despesa").reduce((a, t) => a + Number(t.amount), 0), [transactions]);
  const saldo = totalReceitas - totalDespesas;
  const billsPending = bills.filter(b => !b.paid).reduce((a, b) => a + Number(b.amount), 0);
  const totalDebt = debts.reduce((a, d) => a + (Number(d.total) - Number(d.paid)), 0);

  async function addBill() {
    if (!newBill.name || !newBill.amount || !newBill.due) return;
    const item = { ...newBill, id: "b" + Date.now(), amount: parseFloat(newBill.amount), paid: false };
    await saveItem("bills", item);
    setNewBill({ name: "", amount: "", due: "", category: "Moradia" });
    setShowBillForm(false);
    showToast("✅ Conta adicionada!");
  }

  async function toggleBill(bill) {
    await updateDoc(doc(db, "bills", String(bill.id)), { paid: !bill.paid });
    showToast(bill.paid ? "↩️ Desmarcada" : "✅ Marcada como paga!");
  }

  async function addTx() {
    if (!newTx.name || !newTx.amount || !newTx.date) return;
    const item = { ...newTx, id: "t" + Date.now(), amount: parseFloat(newTx.amount) };
    await saveItem("transactions", item);
    setNewTx({ name: "", amount: "", type: "despesa", date: "", category: "Alimentação" });
    setShowTxForm(false);
    showToast("✅ Lançamento salvo!");
  }

  async function addDebt() {
    if (!newDebt.name || !newDebt.total) return;
    const item = { ...newDebt, id: "d" + Date.now(), total: parseFloat(newDebt.total), paid: parseFloat(newDebt.paid || 0), interest: parseFloat(newDebt.interest || 0) };
    await saveItem("debts", item);
    setNewDebt({ name: "", total: "", paid: "", interest: "" });
    setShowDebtForm(false);
    showToast("✅ Dívida registrada!");
  }

  async function payDebt() {
    const val = parseFloat(payAmount);
    if (!val || val <= 0) return;
    const debt = debts.find(d => d.id === payDebtId);
    if (!debt) return;
    await updateDoc(doc(db, "debts", String(payDebtId)), { paid: Math.min(Number(debt.total), Number(debt.paid) + val) });
    setPayDebtId(null);
    setPayAmount("");
    showToast("✅ Pagamento registrado!");
  }

  const inputStyle = {
    background: "#1a1a2e", border: "1px solid #2a2a4a", borderRadius: 12,
    padding: "10px 14px", color: "#e0e0ff", fontSize: 14, outline: "none", width: "100%",
  };
  const btnPrimary = {
    background: "#7c6af7", color: "#fff", border: "none", borderRadius: 12,
    padding: "10px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer",
  };
  const btnGhost = {
    background: "transparent", color: "#6060aa", border: "1px solid #2a2a4a",
    borderRadius: 12, padding: "10px 18px", fontSize: 13, cursor: "pointer",
  };

  if (loading) return (
    <div style={{ background: "#0d0d1a", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
      <div style={{ fontSize: 40 }}>💸</div>
      <div style={{ color: "#6060aa", fontSize: 14 }}>Carregando seus dados...</div>
    </div>
  );

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#0d0d1a", minHeight: "100vh", color: "#e0e0ff" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Space+Grotesk:wght@600;700&display=swap');
        .pill-tab { transition: all 0.2s; cursor: pointer; padding: 6px 16px; border-radius: 999px; font-size: 13px; font-weight: 500; white-space: nowrap; border: none; }
        .pill-tab.active { background: #7c6af7; color: #fff; }
        .pill-tab:not(.active) { background: transparent; color: #6060aa; }
        .pill-tab:not(.active):hover { color: #a0a0dd; }
        .card { background: #13132a; border: 1px solid #1e1e3a; border-radius: 20px; padding: 20px; }
        .stat-card { background: linear-gradient(135deg, #16162e, #1e1e3e); border: 1px solid #2a2a4a; border-radius: 16px; padding: 18px; }
        .progress-bar { height: 8px; border-radius: 4px; background: #1e1e3a; overflow: hidden; }
        .progress-fill { height: 100%; border-radius: 4px; transition: width 0.5s; }
        .row-item { display: flex; align-items: center; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #1a1a30; }
        .row-item:last-child { border-bottom: none; }
        .section-title { font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700; color: #c0b8ff; margin-bottom: 16px; }
        .modal-bg { position: fixed; inset: 0; background: rgba(0,0,0,0.75); display: flex; align-items: flex-end; justify-content: center; z-index: 50; }
        .modal { background: #13132a; border: 1px solid #2a2a4a; border-radius: 24px 24px 0 0; padding: 28px 24px 40px; width: 100%; max-width: 600px; }
        .toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); background: #1e1e3a; border: 1px solid #3a3a6a; border-radius: 999px; padding: 10px 20px; font-size: 13px; color: #c0b8ff; z-index: 100; white-space: nowrap; }
        .check-box { width: 22px; height: 22px; border-radius: 6px; border: 2px solid #3a3a6a; background: transparent; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all 0.15s; }
        .check-box.checked { background: #7c6af7; border-color: #7c6af7; }
        .del-btn { background: none; border: none; color: #3a2a5a; cursor: pointer; font-size: 20px; line-height: 1; padding: 0 4px; }
        .del-btn:hover { color: #f87171; }
        .live-dot { width: 7px; height: 7px; border-radius: 50%; background: #4ade80; display: inline-block; margin-right: 5px; animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
      `}</style>

      <div style={{ maxWidth: 600, margin: "0 auto", padding: "28px 20px 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: "#fff" }}>
              💸 Minhas Finanças
            </div>
            <div style={{ fontSize: 12, color: "#5050aa", marginTop: 2, display: "flex", alignItems: "center" }}>
              <span className="live-dot" /> ao vivo · Abril 2026
            </div>
          </div>
          <div style={{ background: "#1a1a30", border: "1px solid #2a2a4a", borderRadius: 12, padding: "8px 14px", fontSize: 13, color: saldo >= 0 ? "#4ade80" : "#f87171", fontWeight: 700 }}>
            {fmt(saldo)}
          </div>
        </div>

        <div style={{ display: "flex", gap: 4, overflowX: "auto", paddingBottom: 4, marginBottom: 24, scrollbarWidth: "none" }}>
          {TABS.map((t, i) => (
            <button key={i} className={`pill-tab ${tab === i ? "active" : ""}`} onClick={() => setTab(i)}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 600, margin: "0 auto", padding: "0 20px 100px" }}>

        {tab === 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { label: "Receitas", value: totalReceitas, color: "#4ade80" },
                { label: "Despesas", value: totalDespesas, color: "#f87171" },
                { label: "A pagar", value: billsPending, color: "#fbbf24" },
                { label: "Dívidas", value: totalDebt, color: "#f87171" },
              ].map(({ label, value, color }) => (
                <div key={label} className="stat-card">
                  <div style={{ fontSize: 11, color: "#5050aa", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color }}>{fmt(value)}</div>
                </div>
              ))}
            </div>
            <div className="card">
              <div className="section-title">💡 Resumo do Mês</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#8080bb" }}>
                  <span>Comprometido ({totalReceitas ? Math.round((totalDespesas / totalReceitas) * 100) : 0}%)</span>
                  <span style={{ color: "#e0e0ff" }}>{fmt(totalDespesas)} / {fmt(totalReceitas)}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${Math.min(100, totalReceitas ? (totalDespesas / totalReceitas) * 100 : 0)}%`, background: "linear-gradient(90deg,#7c6af7,#a78bfa)" }} />
                </div>
                <div style={{ fontSize: 12, color: saldo >= 0 ? "#4ade80" : "#f87171", textAlign: "right" }}>
                  {saldo >= 0 ? `✅ ${fmt(saldo)} disponível` : `⚠️ Acima do limite por ${fmt(Math.abs(saldo))}`}
                </div>
              </div>
            </div>
            <div className="card">
              <div className="section-title">📋 Próximas Contas</div>
              {bills.filter(b => !b.paid).slice(0, 5).map(b => (
                <div key={b.id} className="row-item">
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#e0e0ff" }}>{b.name}</div>
                    <div style={{ fontSize: 11, color: "#5050aa" }}>{new Date(b.due + "T00:00:00").toLocaleDateString("pt-BR")} · {b.category}</div>
                  </div>
                  <span style={{ color: "#fbbf24", fontWeight: 700 }}>{fmt(b.amount)}</span>
                </div>
              ))}
              {bills.filter(b => !b.paid).length === 0 && <div style={{ fontSize: 13, color: "#4040aa", textAlign: "center", padding: 12 }}>Nenhuma conta pendente 🎉</div>}
            </div>
          </div>
        )}

        {tab === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 13, color: "#6060aa" }}>{bills.filter(b => !b.paid).length} pendentes · {bills.filter(b => b.paid).length} pagas</div>
              <button style={btnPrimary} onClick={() => setShowBillForm(true)}>+ Nova Conta</button>
            </div>
            <div className="card">
              {[...bills].sort((a, b) => a.due > b.due ? 1 : -1).map(b => (
                <div key={b.id} className="row-item" style={{ opacity: b.paid ? 0.5 : 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div className={`check-box ${b.paid ? "checked" : ""}`} onClick={() => toggleBill(b)}>
                      {b.paid && <span style={{ fontSize: 13, color: "#fff" }}>✓</span>}
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: "#e0e0ff", textDecoration: b.paid ? "line-through" : "none" }}>{b.name}</div>
                      <div style={{ fontSize: 11, color: "#5050aa" }}>{new Date(b.due + "T00:00:00").toLocaleDateString("pt-BR")} · {b.category}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ color: b.paid ? "#4ade80" : "#fbbf24", fontWeight: 700 }}>{fmt(b.amount)}</span>
                    <button className="del-btn" onClick={() => { removeItem("bills", b.id); showToast("🗑️ Removida"); }}>×</button>
                  </div>
                </div>
              ))}
              {bills.length === 0 && <div style={{ fontSize: 13, color: "#4040aa", textAlign: "center", padding: 20 }}>Sem contas cadastradas</div>}
            </div>
          </div>
        )}

        {tab === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 13, color: "#6060aa" }}>{transactions.length} lançamentos</div>
              <button style={btnPrimary} onClick={() => setShowTxForm(true)}>+ Lançamento</button>
            </div>
            {["receita", "despesa"].map(tipo => (
              <div key={tipo} className="card">
                <div className="section-title">{tipo === "receita" ? "📈 Receitas" : "📉 Despesas"}</div>
                {transactions.filter(t => t.type === tipo).map(t => (
                  <div key={t.id} className="row-item">
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: "#e0e0ff" }}>{t.name}</div>
                      <div style={{ fontSize: 11, color: "#5050aa" }}>{new Date(t.date + "T00:00:00").toLocaleDateString("pt-BR")} · {t.category}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ color: tipo === "receita" ? "#4ade80" : "#f87171", fontWeight: 700 }}>
                        {tipo === "despesa" && "- "}{fmt(t.amount)}
                      </span>
                      <button className="del-btn" onClick={() => { removeItem("transactions", t.id); showToast("🗑️ Removido"); }}>×</button>
                    </div>
                  </div>
                ))}
                {transactions.filter(t => t.type === tipo).length === 0 && <div style={{ fontSize: 13, color: "#4040aa", textAlign: "center", padding: 12 }}>Sem {tipo === "receita" ? "receitas" : "despesas"}</div>}
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #1a1a30", display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <span style={{ color: "#6060aa" }}>Total</span>
                  <span style={{ fontWeight: 700, color: tipo === "receita" ? "#4ade80" : "#f87171" }}>
                    {fmt(transactions.filter(t => t.type === tipo).reduce((a, t) => a + Number(t.amount), 0))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 3 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 13, color: "#6060aa" }}>Total: {fmt(totalDebt)}</div>
              <button style={btnPrimary} onClick={() => setShowDebtForm(true)}>+ Nova Dívida</button>
            </div>
            {debts.map(d => {
              const pct = (Number(d.paid) / Number(d.total)) * 100;
              return (
                <div key={d.id} className="card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#e0e0ff" }}>{d.name}</div>
                      {d.interest > 0 && <div style={{ fontSize: 11, color: "#f87171", marginTop: 2 }}>{d.interest}% a.m.</div>}
                    </div>
                    <button className="del-btn" onClick={() => { removeItem("debts", d.id); showToast("🗑️ Removida"); }}>×</button>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6060aa", marginBottom: 6 }}>
                    <span>Pago: {fmt(d.paid)}</span>
                    <span>Restante: {fmt(Number(d.total) - Number(d.paid))}</span>
                  </div>
                  <div className="progress-bar" style={{ marginBottom: 14 }}>
                    <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 80 ? "linear-gradient(90deg,#4ade80,#22d3ee)" : "linear-gradient(90deg,#7c6af7,#a78bfa)" }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 12, color: "#6060aa" }}>{Math.round(pct)}% quitado</span>
                    <button style={{ ...btnGhost, fontSize: 12, padding: "8px 14px" }} onClick={() => { setPayDebtId(d.id); setPayAmount(""); }}>Registrar Pagamento</button>
                  </div>
                </div>
              );
            })}
            {debts.length === 0 && <div className="card" style={{ textAlign: "center", padding: 32, color: "#4040aa" }}>Sem dívidas cadastradas 🎉</div>}
          </div>
        )}
      </div>

      {toast && <div className="toast">{toast}</div>}

      {showBillForm && (
        <div className="modal-bg" onClick={() => setShowBillForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Space Grotesk'", fontSize: 18, fontWeight: 700, marginBottom: 20, color: "#c0b8ff" }}>Nova Conta a Pagar</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input style={inputStyle} placeholder="Nome da conta" value={newBill.name} onChange={e => setNewBill({ ...newBill, name: e.target.value })} />
              <input style={inputStyle} type="number" placeholder="Valor (R$)" value={newBill.amount} onChange={e => setNewBill({ ...newBill, amount: e.target.value })} />
              <input style={inputStyle} type="date" value={newBill.due} onChange={e => setNewBill({ ...newBill, due: e.target.value })} />
              <select style={inputStyle} value={newBill.category} onChange={e => setNewBill({ ...newBill, category: e.target.value })}>
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <button style={{ ...btnGhost, flex: 1 }} onClick={() => setShowBillForm(false)}>Cancelar</button>
                <button style={{ ...btnPrimary, flex: 1 }} onClick={addBill}>Adicionar</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showTxForm && (
        <div className="modal-bg" onClick={() => setShowTxForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Space Grotesk'", fontSize: 18, fontWeight: 700, marginBottom: 20, color: "#c0b8ff" }}>Novo Lançamento</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input style={inputStyle} placeholder="Descrição" value={newTx.name} onChange={e => setNewTx({ ...newTx, name: e.target.value })} />
              <input style={inputStyle} type="number" placeholder="Valor (R$)" value={newTx.amount} onChange={e => setNewTx({ ...newTx, amount: e.target.value })} />
              <input style={inputStyle} type="date" value={newTx.date} onChange={e => setNewTx({ ...newTx, date: e.target.value })} />
              <div style={{ display: "flex", gap: 8 }}>
                {["receita", "despesa"].map(t => (
                  <button key={t} onClick={() => setNewTx({ ...newTx, type: t })} style={{ flex: 1, padding: "9px 0", borderRadius: 12, border: "1px solid", borderColor: newTx.type === t ? (t === "receita" ? "#4ade80" : "#f87171") : "#2a2a4a", background: newTx.type === t ? (t === "receita" ? "#1a3a2a" : "#3a1a1a") : "transparent", color: newTx.type === t ? (t === "receita" ? "#4ade80" : "#f87171") : "#6060aa", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                    {t === "receita" ? "📈 Receita" : "📉 Despesa"}
                  </button>
                ))}
              </div>
              <select style={inputStyle} value={newTx.category} onChange={e => setNewTx({ ...newTx, category: e.target.value })}>
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <button style={{ ...btnGhost, flex: 1 }} onClick={() => setShowTxForm(false)}>Cancelar</button>
                <button style={{ ...btnPrimary, flex: 1 }} onClick={addTx}>Adicionar</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDebtForm && (
        <div className="modal-bg" onClick={() => setShowDebtForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Space Grotesk'", fontSize: 18, fontWeight: 700, marginBottom: 20, color: "#c0b8ff" }}>Nova Dívida</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input style={inputStyle} placeholder="Nome" value={newDebt.name} onChange={e => setNewDebt({ ...newDebt, name: e.target.value })} />
              <input style={inputStyle} type="number" placeholder="Valor total (R$)" value={newDebt.total} onChange={e => setNewDebt({ ...newDebt, total: e.target.value })} />
              <input style={inputStyle} type="number" placeholder="Já pago (R$)" value={newDebt.paid} onChange={e => setNewDebt({ ...newDebt, paid: e.target.value })} />
              <input style={inputStyle} type="number" placeholder="Juros % a.m. (opcional)" value={newDebt.interest} onChange={e => setNewDebt({ ...newDebt, interest: e.target.value })} />
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <button style={{ ...btnGhost, flex: 1 }} onClick={() => setShowDebtForm(false)}>Cancelar</button>
                <button style={{ ...btnPrimary, flex: 1 }} onClick={addDebt}>Adicionar</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {payDebtId && (
        <div className="modal-bg" onClick={() => setPayDebtId(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Space Grotesk'", fontSize: 18, fontWeight: 700, marginBottom: 20, color: "#c0b8ff" }}>Registrar Pagamento</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input style={inputStyle} type="number" placeholder="Valor pago (R$)" value={payAmount} onChange={e => setPayAmount(e.target.value)} />
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <button style={{ ...btnGhost, flex: 1 }} onClick={() => setPayDebtId(null)}>Cancelar</button>
                <button style={{ ...btnPrimary, flex: 1 }} onClick={payDebt}>Confirmar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
