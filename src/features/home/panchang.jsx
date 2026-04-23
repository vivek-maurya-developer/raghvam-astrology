import "./panchang.css";
import { useEffect, useMemo, useState } from "react";

function Panchang() {
  const [todayData, setTodayData] = useState(null);
  const [tomorrowData, setTomorrowData] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ IST date format
  const formatDate = (date) => {
    const d = new Date(date);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}T00:00:00+05:30`;
  };

  // ✅ API call
  const fetchPanchang = async (date, setter) => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/panchang?datetime=${formatDate(date)}`
      );

      const data = await res.json();

      // 🔥 correct extraction
      setter(data?.data);
    } catch (err) {
      console.error("Error fetching Panchang:", err);
    }
  };

  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    Promise.all([
      fetchPanchang(today, setTodayData),
      fetchPanchang(tomorrow, setTomorrowData),
    ]).finally(() => setLoading(false));
  }, []);

  const getRowsFromData = (data) => [
    {
      left: { label: "Tithi", value: data?.tithi?.name },
      right: { label: "Nakshatra", value: data?.nakshatra?.name },
    },
    {
      left: { label: "Yoga", value: data?.yoga?.name },
      right: { label: "Karan", value: data?.karana?.name },
    },
    {
      left: { label: "Vaar", value: data?.vaara },
    },
    {
      left: { label: "Paksha", value: data?.paksha },
    },
  ];

  const cardData = [
    { id: "today", title: "Today's Panchang", data: todayData },
    { id: "tomorrow", title: "Tomorrow's Panchang", data: tomorrowData },
  ];

  const validCards = useMemo(
    () => cardData.filter((card) => card?.data),
    [todayData, tomorrowData]
  );

  if (loading) return <p>Loading Panchang...</p>;

  return (
    <section className="panchang-wrapper">
      {validCards.map((card) => (
        <div className="panchang-item" key={card.id}>
          <div className="panchang-box">
            <div className="panchang-header">{card.title}</div>

            <table className="panchang-table">
              <tbody>
                {getRowsFromData(card.data).map((row, index) => (
                  <tr key={index}>
                    <th>{row.left?.label}</th>
                    <td>{row.left?.value || "—"}</td>
                    <th>{row.right?.label}</th>
                    <td>{row.right?.value || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Panchang;