# Waste Bank System (ระบบธนาคารขยะ)

ระบบธนาคารขยะสำหรับจัดการการรับฝากขยะรีไซเคิลโดยใช้กล้องช่วยคัดแยกประเภทขยะ พร้อมระบบยืนยันตัวตนแบบ 2 ระดับ ได้แก่ ผู้จัดการ และ นักปฏิบัติการ

## 📋 สารบัญ
- [เป้าหมาย](#เป้าหมาย)
- [ฟีเจอร์หลัก](#ฟีเจอร์หลัก)
- [โครงสร้าง File Structure](#โครงสร้าง-file-structure)
- [เอกสารสำคัญ](#เอกสารสำคัญ)
- [วิธีใช้งาน](#วิธีใช้งาน)

## 🎯 เป้าหมาย
- เก็บข้อมูลประเภทและจำนวนขยะที่นำมาฝาก
- คำนวณมูลค่าทางการเงินจากขยะรีไซเคิล
- รองรับการลงชื่อเข้าใช้ของผู้ใช้งาน 2 ระดับ: ผู้จัดการ และ นักปฏิบัติการ
- ใช้กล้องหรืออินเทอร์เฟซในการตรวจจับประเภทขยะ
- สร้างรายงานสถิติและการเงินเพื่อการจัดการและบริหารระบบ

## ✨ ฟีเจอร์หลัก
- 🔐 ระบบลงชื่อเข้าใช้สำหรับผู้ใช้ทั้งสองระดับ
- 👥 ระบบสิทธิ์ผู้ใช้: ผู้จัดการมีสิทธิ์ควบคุมและดูรายงานได้มากกว่า
- 📸 การตรวจจับประเภทขยะด้วยกล้อง
- 📊 บันทึกประเภทขยะ จำนวนขยะ วันที่ และมูลค่าทางการเงิน
- 📈 สร้างรายงานสถิติปริมาณขยะและรายงานยอดเงิน
- 📅 รองรับการกรองข้อมูลตามช่วงเวลา

## 📁 โครงสร้าง File Structure

### ขั้นปัจจุบัน (Documentation Phase)
```
4309/
├── 📄 README.md              # เอกสารแนะนำโปรเจคและคำแนะนำ (ไฟล์นี้)
├── 📋 SRS.md                 # Software Requirements Specification - ข้อกำหนดซอฟต์แวร์
├── 🏗️  ARCHITECTURE.md       # เอกสารสถาปัตยกรรมระบบและการออกแบบ
└── 📝 claude.md              # บันทึกข้อมูล SRS ในรูปแบบเอกสาร
```

### โครงสร้างที่วางแผนไว้ (Planned Structure)
เมื่อการพัฒนาเริ่มต้น โปรเจคจะมีโครงสร้างดังนี้:

```
4309/
├── 📄 README.md
├── 📋 SRS.md
├── 🏗️  ARCHITECTURE.md
├── 📝 claude.md
│
├── 📁 src/                         # Source Code
│   ├── 🔐 auth/                    # Authentication & Authorization
│   │   ├── login.py
│   │   ├── user_manager.py
│   │   └── permissions.py
│   │
│   ├── 📸 camera/                  # Camera Integration
│   │   ├── camera_interface.py
│   │   ├── image_processor.py
│   │   └── waste_detector.py
│   │
│   ├── 💾 database/                # Database Operations
│   │   ├── db_manager.py
│   │   ├── models.py
│   │   └── queries.py
│   │
│   ├── 📊 reporting/               # Reporting Module
│   │   ├── report_generator.py
│   │   ├── statistics.py
│   │   └── financial_report.py
│   │
│   ├── 🖥️  ui/                     # User Interface
│   │   ├── main_window.py
│   │   ├── login_screen.py
│   │   ├── operator_screen.py
│   │   ├── manager_screen.py
│   │   └── report_screen.py
│   │
│   └── 🛠️  utils/                  # Utilities
│       ├── config.py
│       ├── logger.py
│       └── constants.py
│
├── 📁 tests/                       # Unit Tests
│   ├── test_auth.py
│   ├── test_camera.py
│   ├── test_database.py
│   └── test_reporting.py
│
├── 📁 docs/                        # Additional Documentation
│   ├── API_DOCS.md
│   ├── DATABASE_SCHEMA.md
│   ├── USER_MANUAL.md
│   └── INSTALLATION_GUIDE.md
│
├── 📁 config/                      # Configuration Files
│   ├── config.yaml
│   ├── database.yaml
│   └── logging.yaml
│
├── 📁 data/                        # Data Storage
│   ├── database.db
│   └── logs/
│
├── 🐍 requirements.txt             # Python Dependencies
├── 🔧 setup.py                     # Setup Configuration
├── .gitignore                      # Git Ignore Rules
└── LICENSE                         # License File
```

## 📄 เอกสารสำคัญ

| ไฟล์ | คำอธิบาย | จุดประสงค์ |
|------|--------|----------|
| **SRS.md** | Software Requirements Specification | ระบุข้อกำหนดฟังก์ชัน ข้อกำหนดไม่ใช้งาน และกรณีการใช้งาน |
| **ARCHITECTURE.md** | Architecture & Design Document | อธิบายสถาปัตยกรรมระบบ ส่วนประกอบ และการทำงานของโมดูล |
| **claude.md** | Specification Reference | บันทึก SRS ในรูปแบบย่อ เพื่อการอ้างอิงด่วน |
| **README.md** | Project Overview | ให้ภาพรวมโปรเจค โครงสร้างไฟล์ และคำแนะนำ (ไฟล์นี้) |

## 🚀 วิธีใช้งาน

### 1. เข้าใจข้อกำหนด
```
อ่านลำดับ:
1️⃣  README.md (ไฟล์นี้) - เข้าใจภาพรวม
2️⃣  SRS.md - ศึกษาข้อกำหนดฟังก์ชันและไม่ใช้งาน
3️⃣  ARCHITECTURE.md - เข้าใจการออกแบบสถาปัตยกรรม
4️⃣  claude.md - อ้างอิงรายละเอียดเพิ่มเติม
```

### 2. เตรียมสภาพแวดล้อมการพัฒนา
```bash
# Clone or setup the project
cd 4309

# Install dependencies (when implementation starts)
pip install -r requirements.txt

# Configure the system
python setup.py install
```

### 3. การพัฒนาและการทดสอบ
```bash
# Run unit tests
pytest tests/

# Run the application
python src/main.py

# Check logs
tail -f data/logs/app.log
```

## 👥 ผู้ใช้และสิทธิ์

### ผู้จัดการ (Manager)
- ✅ สร้าง แก้ไข ลบบัญชีผู้ใช้
- ✅ ดูรายงานสถิติปริมาณขยะและเงิน
- ✅ กรองข้อมูลตามช่วงเวลา
- ✅ จัดการระบบทั้งหมด

### นักปฏิบัติการ (Operator)
- ✅ บันทึกขยะที่คัดแยกโดยกล้อง
- ✅ ดูสถิติข้อมูลของตนเองเท่านั้น
- ❌ ไม่สามารถจัดการบัญชีผู้ใช้
- ❌ ไม่สามารถเข้าถึงรายงานระบบ

## 📊 ขั้นตอนการพัฒนา

1. **Phase 1 - Documentation** ✅ (ปัจจุบัน)
   - ✅ สร้าง SRS
   - ✅ ออกแบบสถาปัตยกรรม
   - ⏳ รอการอนุมัติข้อกำหนด

2. **Phase 2 - Backend Development** ⏳
   - Database Design
   - Authentication System
   - API Development

3. **Phase 3 - Frontend Development** ⏳
   - UI/UX Implementation
   - Camera Integration
   - Reporting Module

4. **Phase 4 - Testing & Deployment** ⏳
   - Unit Testing
   - Integration Testing
   - System Deployment

## 📞 ติดต่อและสนับสนุน

สำหรับคำถามหรือข้อเสนอแนะ กรุณาติดต่อทีมพัฒนา
