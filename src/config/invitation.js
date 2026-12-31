export const EVENT_CONFIG = {
  graduateName: import.meta.env.VITE_GRADUATE_NAME || 'Tân cử nhân',
  shortName: import.meta.env.VITE_SHORT_NAME || 'mình',
  major: 'Ngành An toàn thông tin',
  className: 'Lớp 22162A',
  university: 'Trường Đại học Sư phạm Kỹ thuật TP.HCM (HCMUTE)',
  venue: 'Hội trường lớn (Main Hall), HCMUTE',
  address: '01 Võ Văn Ngân, TP.HCM',
  dateLabel: 'Thứ Bảy, 09 tháng 01 năm 2027', // Sửa theo lịch chính thức của trường
  timeLabel: '11:00 – 12:15',
  contactPhone: '0338 261 393',

  // Định dạng ISO có múi giờ  contactPhone: '0338 261 393',+07:00 cho bộ đếm ngược & nút Google Lịch
  isoDate: '2027-01-09T11:00:00+07:00',
  endIsoDate: '2027-01-09T12:15:00+07:00',

  mapsUrl: 'https://maps.app.goo.gl/vBfS3D7XsQ17Qae66',
  coverImage: '/graduation-photo.jpg', // Bỏ file ảnh vào public/graduation-photo.jpg
  contactPhone: import.meta.env.VITE_CONTACT_PHONE || '', // Điền số điện thoại nếu muốn hiện nút gọi trực tiếp
  hashtag: '#HCMUTE2027',

  personalNote:
    'Bốn năm thanh xuân khép lại thật đẹp. Rất mong có sự hiện diện của bạn để cùng lưu giữ những bức ảnh đáng nhớ trong ngày đặc biệt này.',
};
