export default function Home() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">BTEC Repair</div>
        <a className="topbar-link" href="#request">
          แจ้งซ่อมทันที
        </a>
      </header>

      <main className="hero-section">
        <span className="hero-badge">ระบบรับซ่อมอุปกรณ์ไอทีออนไลน์</span>
        <h1>ซ่อมอุปกรณ์ไอทีง่าย ได้มาตรฐาน พร้อมรับ-ส่งถึงบ้าน</h1>
        <p>
          บริการซ่อมคอมฯ มือถือ และอุปกรณ์ไอทีทุกชนิด พร้อมติดตามสถานะออนไลน์และแจ้งเตือนถึงคุณทันที
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#request">
            แจ้งซ่อมทันที
          </a>
          <a className="btn btn-secondary" href="#services">
            ดูบริการทั้งหมด
          </a>
        </div>
      </main>

      <section className="service-overview" id="services">
        <h2>บริการหลักของเรา</h2>
        <p className="section-description">
          เลือกบริการที่เหมาะกับปัญหาของคุณ เรามีทีมช่างพร้อมช่วยเหลือทั้งแบบนัดรับและจัดส่งถึงบ้าน
        </p>
        <div className="cards-grid">
          <article className="card">
            <h3>ซ่อมคอมพิวเตอร์</h3>
            <p>ซ่อมฮาร์ดแวร์ ติดตั้งระบบปฏิบัติการ แก้ปัญหาเครื่องไม่บูต และตรวจเช็คสภาพเครื่อง</p>
          </article>
          <article className="card">
            <h3>ซ่อมมือถือ</h3>
            <p>เปลี่ยนหน้าจอ แบตเตอรี่ ซ่อมกล้อง และแก้ปัญหาเครื่องช้าโดยช่างผู้เชี่ยวชาญ</p>
          </article>
          <article className="card">
            <h3>ดูแลระบบไอที</h3>
            <p>ติดตั้งเครือข่าย สำรองข้อมูล ป้องกันไวรัส และดูแลระบบให้ปลอดภัยตลอดเวลา</p>
          </article>
        </div>
      </section>

      <section className="how-it-works">
        <h2>วิธีใช้งานง่าย ๆ</h2>
        <ol>
          <li>
            <strong>1</strong>
            <div>
              <h3>แจ้งรายละเอียดปัญหา</h3>
              <p>กรอกข้อมูลอุปกรณ์และอาการที่ต้องการซ่อมผ่านระบบออนไลน์</p>
            </div>
          </li>
          <li>
            <strong>2</strong>
            <div>
              <h3>รับการประเมินและนัดหมาย</h3>
              <p>ทีมช่างติดต่อกลับเพื่อประเมินราคาและนัดวันรับ-ส่งตามสะดวก</p>
            </div>
          </li>
          <li>
            <strong>3</strong>
            <div>
              <h3>ส่งงานถึงบ้านคุณ</h3>
              <p>เราดูแลตั้งแต่รับอุปกรณ์ จนส่งคืน พร้อมรายงานสถานะผ่านระบบ</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="profile-section">
        <h2>ผู้พัฒนาเว็บไซต์</h2>
        <div className="profile-card">
          <div>
            <p className="profile-role">ผู้พัฒนาเว็บ</p>
            <h3>นางสาวปภาวรินทร์ พังชาลี</h3>
            <p className="profile-detail">ระดับ ปวส.1</p>
          </div>
          <div className="profile-skill">
            <p>ความเชี่ยวชาญ</p>
            <strong>กีฬา</strong>
          </div>
        </div>
      </section>

      <section className="contact-section" id="request">
        <div>
          <h2>พร้อมให้บริการแล้ว</h2>
          <p>
            หากต้องการซ่อมอุปกรณ์ไอที แจ้งข้อมูลและทางเราจะติดต่อกลับภายใน 30 นาที
          </p>
        </div>
        <a className="btn btn-primary" href="mailto:contact@btec-app.com">
          ติดต่อเราตอนนี้
        </a>
      </section>
    </div>
  );
}
