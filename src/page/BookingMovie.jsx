import React, { useState } from "react";
import dataGhe from "./data.json";

function BookingMovie() {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seat) => {
    if (seat.daDat) return;
    if (selectedSeats.find((s) => s.soGhe === seat.soGhe)) {
      setSelectedSeats(selectedSeats.filter((s) => s.soGhe !== seat.soGhe));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.gia, 0);

  return (
    <div className="bookingMovie">
      <h1 style={{ color: "yellow", textAlign: "center" }}>
        ĐẶT VÉ XEM PHIM CYBERLEARN.VN
      </h1>

      <div className="screen">Màn hình</div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div>
          {dataGhe.map((row, index) => (
            <div key={index} style={{ marginBottom: "10px" }}>
              <span className="firstChar">{row.hang}</span>
              {row.danhSachGhe.map((seat) => {
                let className = "ghe";
                if (seat.daDat) className = "gheDuocChon";
                else if (selectedSeats.find((s) => s.soGhe === seat.soGhe))
                  className = "gheDangChon";

                return (
                  <button
                    key={seat.soGhe}
                    className={className}
                    onClick={() => toggleSeat(seat)}
                  >
                    {seat.soGhe}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div style={{ marginLeft: "50px", textAlign: "left" }}>
          <h2 style={{ color: "white" }}>DANH SÁCH GHẾ BẠN CHỌN</h2>
          <table
            style={{
              width: "100%",
              color: "white",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr style={{ borderBottom: "2px solid white" }}>
                <th>Số ghế</th>
                <th>Giá</th>
                <th>Hủy</th>
              </tr>
            </thead>
            <tbody>
              {selectedSeats.map((seat) => (
                <tr key={seat.soGhe}>
                  <td>{seat.soGhe}</td>
                  <td>{seat.gia.toLocaleString()}đ</td>
                  <td>
                    <button
                      style={{
                        background: "none",
                        color: "red",
                        border: "none",
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        setSelectedSeats(
                          selectedSeats.filter((s) => s.soGhe !== seat.soGhe),
                        )
                      }
                    >
                      ✖
                    </button>
                  </td>
                </tr>
              ))}
              <tr style={{ fontWeight: "bold", color: "yellow" }}>
                <td colSpan="2">Tổng tiền</td>
                <td>{totalPrice.toLocaleString()}đ</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default BookingMovie;
