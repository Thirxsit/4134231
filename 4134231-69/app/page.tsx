export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Waste Bank System</h1>
      <p>ระบบธนาคารขยะสำหรับจัดการการรับฝากขยะรีไซเคิล</p>
      <section>
        <h2>ฟีเจอร์หลัก</h2>
        <ul>
          <li>ระบบลงชื่อเข้าใช้และสิทธิ์ผู้ใช้ 2 ระดับ</li>
          <li>บันทึกข้อมูลประเภทขยะ จำนวน และมูลค่า</li>
          <li>รายงานสถิติและการเงิน</li>
        </ul>
      </section>
    </main>
  );
}
