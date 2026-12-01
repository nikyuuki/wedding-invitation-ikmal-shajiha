import Link from "next/link";
import { Countdown, Guestbook } from "../components/InvitationInteractions";
import ScrollReveal from "../components/ScrollReveal";

export const metadata = {
  title: "Ikmal & Shajiha | Majlis Perkahwinan"
};

export default function InvitationPage() {
  return (
    <main className="page invitation-page">
      <section className="poster" aria-labelledby="couple-names">
        <div className="poster-text">
          <p className="bismillah" lang="ar" dir="rtl">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
          <p className="lead">Bersama keluarga tersayang</p>
          <p className="parents">
            <span>Mohd Yusop Bin Udin (Cikgu Usop)</span>
            <span className="amp">&amp;</span>
            <span>Rosilah Binti Ahmad</span>
          </p>
          <p className="lead">Menjemput ke majlis perkahwinan putera kami</p>
          <h1 className="names" id="couple-names">Ikmal &amp; Shajiha</h1>
          <p className="date">Sabtu, 30 Januari 2027</p>
          <p className="time">11 Pagi - 3 Petang</p>
          <div className="contact-row">
            <div className="venue-block">
              <svg className="pin" viewBox="0 0 24 32" aria-hidden="true">
                <path fill="currentColor" d="M12 0C5.4 0 0 5.2 0 11.7 0 20 12 32 12 32s12-12 12-20.3C24 5.2 18.6 0 12 0Zm0 16.2a4.7 4.7 0 1 1 0-9.4 4.7 4.7 0 0 1 0 9.4Z" />
              </svg>
              <div>
                <strong>Dewan SK Berjaya</strong>
                <address>Parit 3 Ban 3,<br />45400 Sekinchan,<br />Selangor Darul Ehsan</address>
              </div>
            </div>
            <div className="contact-block">
              <strong>Hubungi <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z" /></svg></strong>
              <a href="tel:+601135732003">601135732003 (Bapa)</a>
            </div>
          </div>
        </div>
      </section>
      <ScrollReveal as="section" className="panel" aria-labelledby="reception-heading">
        <p className="eyebrow">Majlis perkahwinan</p>
        <h2 id="reception-heading">Maklumat Majlis</h2>
        <p className="panel-intro">Kami menjemput anda ke majlis perkahwinan putera kami pada</p>
        <p className="event-date"><span>Sabtu</span><strong>30</strong><span>Januari 2027</span></p>
        <p className="event-time">11 Pagi - 3 Petang</p>
        <div className="divider" aria-hidden="true" />
        <h3>Menuju hari bahagia</h3>
        <Countdown />
      </ScrollReveal>

      <ScrollReveal as="section" className="panel" aria-labelledby="calendar-heading">
        <p className="eyebrow">Simpan tarikh</p>
        <h2 id="calendar-heading">Januari 2027</h2>
        <table className="calendar">
          <caption>Kalendar Januari 2027, tarikh majlis 30 Januari</caption>
          <thead><tr><th scope="col">Isn</th><th scope="col">Sel</th><th scope="col">Rab</th><th scope="col">Kha</th><th scope="col">Jum</th><th scope="col">Sab</th><th scope="col">Ahd</th></tr></thead>
          <tbody>
            <tr><td /><td /><td /><td /><td>1</td><td>2</td><td>3</td></tr>
            <tr><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
            <tr><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td></tr>
            <tr><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td></tr>
            <tr><td>25</td><td>26</td><td>27</td><td>28</td><td>29</td><td><span className="calendar-date" aria-label="30 Januari, tarikh majlis">30</span></td><td>31</td></tr>
          </tbody>
        </table>
        <a className="action-button" href="https://calendar.google.com/calendar/render?action=TEMPLATE&amp;text=Majlis+Perkahwinan+Ikmal+%26+Shajiha&amp;dates=20270130T030000Z%2F20270130T070000Z&amp;location=Dewan+SK+Berjaya%2C+Parit+3+Ban+3%2C+45400+Sekinchan%2C+Selangor" target="_blank" rel="noopener noreferrer">Tambah ke kalendar ↗</a>
      </ScrollReveal>

      <ScrollReveal as="section" className="panel" aria-labelledby="location-heading">
        <p className="eyebrow">Temui kami di sini</p>
        <h2 id="location-heading">Lokasi Majlis</h2>
        <p className="location-name">Dewan SK Berjaya</p>
        <p className="location-address">Parit 3 Ban 3, 45400 Sekinchan,<br />Selangor Darul Ehsan</p>
        <iframe className="map" title="Peta lokasi Dewan SK Berjaya" src="https://maps.google.com/maps?q=3.5025696%2C101.1616642&amp;z=16&amp;output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <div className="action-links">
          <a className="action-button" href="https://maps.app.goo.gl/Tjb4Pn331zEDY1io8" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>
          <a className="action-button action-button-outline" href="https://waze.com/ul?ll=3.5025696%2C101.1616642&amp;navigate=yes" target="_blank" rel="noopener noreferrer">Waze ↗</a>
        </div>
      </ScrollReveal>

      <ScrollReveal><Guestbook /></ScrollReveal>
      <Link className="back-button" href="/">← Kembali ke sampul</Link>
    </main>
  );
}
