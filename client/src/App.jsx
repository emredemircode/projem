import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'https://voidwalker-api.onrender.com';

function App() {
  const [apiStatus, setApiStatus] = useState('');
  const [currentPage, setCurrentPage] = useState('home');
  const [showModal, setShowModal] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminPass, setAdminPass] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    axios.get(`${API_URL}/`)
      .then(res => setApiStatus(res.data))
      .catch(() => setApiStatus('API bağlantısı kurulamadı'));
  }, []);

  useEffect(() => {
    if (showAdmin) {
      axios.get(`${API_URL}/offers`)
        .then(res => setOffers(res.data))
        .catch(err => console.log('Teklifler alınamadı', err));
    }
  }, [showAdmin]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/offers`, formData);
      alert('Mesajınız alındı. En kısa sürede dönüş yapılacak.');
      setShowModal(false);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      alert('Gönderim başarısız oldu. Lütfen tekrar deneyin.');
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPass === 'Eds.1234') setShowAdmin(true);
    else alert('Şifre hatalı');
  };

  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
      setCurrentPage('admin');
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const prices = [
    { name: 'Başlangıç', price: '5.000 TL', features: ['Kurumsal Web Sitesi', 'Mobil Uyumlu', '5 Sayfa'] },
    { name: 'Profesyonel', price: '15.000 TL', features: ['E-Ticaret Sitesi', 'Admin Panel', '10 Sayfa'] },
    { name: 'Kurumsal', price: '30.000 TL', features: ['Özel Yazılım', 'API Entegrasyonu', 'Mobil Uygulama'] }
  ];

  return (
    <div style={{ background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)' }} className="min-h-screen text-white">
      <header className="bg-black/40 backdrop-blur-md py-4 shadow-lg sticky top-0 z-40 border-b border-white/20">
        <div className="container mx-auto px-4 flex justify-between items-center flex-wrap">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent cursor-pointer" onClick={() => setCurrentPage('home')}>
            VoidWalker Tech
          </h1>
          <nav className="space-x-4">
            <button onClick={() => setCurrentPage('home')} className="hover:text-cyan-300 transition">Ana Sayfa</button>
            <button onClick={() => setCurrentPage('prices')} className="hover:text-cyan-300 transition">Fiyatlar</button>
            <button onClick={() => setCurrentPage('about')} className="hover:text-cyan-300 transition">Hakkımızda</button>
          </nav>
        </div>
      </header>

      {currentPage === 'home' && (
        <>
          <section className="container mx-auto px-4 py-20 text-center">
            <div className="inline-block px-3 py-1 bg-cyan-500/20 rounded-full text-cyan-300 text-sm mb-4">✨ Geleceğin Yazılımı</div>
            <h2 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-200 via-blue-300 to-purple-300 bg-clip-text text-transparent">Profesyonel Yazılım Hizmetleri</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">Web, Mobil, Bot ve Güvenlik çözümleriyle işinizi geleceğe taşıyoruz.</p>
            <button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-full transition shadow-lg text-lg">
              🚀 Teklif Al
            </button>
            <p className="mt-6 text-sm text-gray-300">API Durumu: {apiStatus}</p>
          </section>

          <section className="py-16 bg-black/30 backdrop-blur-sm">
            <div className="container mx-auto px-4">
              <h3 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">Hizmetlerimiz</h3>
              <div className="grid md:grid-cols-3 gap-10">
                <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl text-center hover:scale-105 transition border border-white/30 shadow-2xl">
                  <div className="text-6xl mb-4">💻</div>
                  <h4 className="text-2xl font-bold mb-2">Web Geliştirme</h4>
                  <p className="text-gray-200">Modern, hızlı ve ölçeklenebilir web siteleri</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl text-center hover:scale-105 transition border border-white/30 shadow-2xl">
                  <div className="text-6xl mb-4">📱</div>
                  <h4 className="text-2xl font-bold mb-2">Mobil Uygulama</h4>
                  <p className="text-gray-200">iOS ve Android için native uygulamalar</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl text-center hover:scale-105 transition border border-white/30 shadow-2xl">
                  <div className="text-6xl mb-4">🤖</div>
                  <h4 className="text-2xl font-bold mb-2">Otomasyon Botları</h4>
                  <p className="text-gray-200">Sosyal medya, veri çekme ve API botları</p>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16">
            <div className="container mx-auto px-4 text-center">
              <h3 className="text-3xl font-bold mb-4">Yazılımda Yeni Bir Soluk</h3>
              <p className="text-gray-200 max-w-2xl mx-auto">Projelerinize değer katmak, hayallerinizi gerçeğe dönüştürmek için buradayız.</p>
            </div>
          </section>
        </>
      )}

      {currentPage === 'prices' && (
        <section className="container mx-auto px-4 py-20">
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">Fiyat Paketlerimiz</h2>
          <p className="text-center text-gray-200 mb-12">İhtiyacınıza en uygun paketi seçin.</p>
          <div className="grid md:grid-cols-3 gap-10">
            {prices.map((pkg, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center hover:scale-105 transition border border-white/30 shadow-2xl">
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-4xl text-cyan-400 font-bold mb-4">{pkg.price}</p>
                <ul className="text-gray-200 mb-6 space-y-2">
                  {pkg.features.map((f, i) => <li key={i}>✓ {f}</li>)}
                </ul>
                <button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 px-6 py-2 rounded-full transition w-full">Teklif Al</button>
              </div>
            ))}
          </div>
        </section>
      )}

      {currentPage === 'about' && (
        <section className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">Hakkımızda</h2>
          <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md p-8 rounded-xl border border-white/30 space-y-4 shadow-2xl">
            <p>VoidWalker Tech, 2026 yılında kurulmuş, yenilikçi yazılım çözümleri üreten bir teknoloji şirketidir.</p>
            <p>Web, mobil, otomasyon ve siber güvenlik alanlarında profesyonel hizmet veriyoruz.</p>
            <p className="text-cyan-400 font-semibold">Hayallerinizi gerçeğe dönüştürüyoruz.</p>
          </div>
        </section>
      )}

      {currentPage === 'admin' && (
        <section className="container mx-auto px-4 py-20">
          {!showAdmin ? (
            <div className="max-w-md mx-auto bg-white/10 backdrop-blur-md p-8 rounded-xl border border-white/30 shadow-2xl">
              <h2 className="text-2xl font-bold mb-4 text-center">Admin Girişi</h2>
              <form onSubmit={handleAdminLogin}>
                <input type="password" placeholder="Şifre" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} className="w-full p-2 mb-4 rounded bg-black/40 text-white" />
                <button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 py-2 rounded-full">Giriş</button>
              </form>
            </div>
          ) : (
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl max-w-2xl mx-auto border border-white/30 shadow-2xl">
              <h2 className="text-3xl font-bold mb-4 text-center">Admin Paneli</h2>
              <p className="text-gray-300 mb-4">📬 Gelen Talepler:</p>
              {offers.length === 0 && <p className="text-gray-400">Henüz talep yok.</p>}
              {offers.map(offer => (
                <div key={offer.id} className="bg-gray-800 p-3 rounded-lg mb-3">
                  <p><strong>{offer.name}</strong> ({offer.email})</p>
                  <p className="text-sm text-gray-300">{offer.message}</p>
                  <p className="text-xs text-gray-400">{offer.created_at}</p>
                </div>
              ))}
              <button onClick={() => setShowAdmin(false)} className="mt-4 text-cyan-400 hover:underline">Çıkış</button>
            </div>
          )}
        </section>
      )}

      <footer className="bg-black/30 backdrop-blur-md py-6 text-center text-gray-300 border-t border-white/20 mt-10">
        <p>&copy; 2026 VoidWalker Tech - Geleceği Kodluyoruz</p>
      </footer>

      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-gray-900 rounded-2xl p-8 w-full max-w-md border border-cyan-500/30 shadow-2xl">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">Teklif Al</h3>
            <form onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Adınız" value={formData.name} onChange={handleChange} className="w-full p-2 mb-3 rounded bg-gray-800 text-white" required />
              <input type="email" name="email" placeholder="E-posta" value={formData.email} onChange={handleChange} className="w-full p-2 mb-3 rounded bg-gray-800 text-white" required />
              <textarea name="message" placeholder="Proje detayları..." value={formData.message} onChange={handleChange} className="w-full p-2 mb-3 rounded bg-gray-800 text-white" rows="4" required />
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-700 rounded-full">İptal</button>
                <button type="submit" className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full">Gönder</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;