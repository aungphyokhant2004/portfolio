import { useState } from "react";
import { SiFacebook, SiTelegram, SiTiktok, SiGmail, SiViber, SiWhatsapp } from "react-icons/si";
import { CiPaperplane } from "react-icons/ci";
import { FaLinkedin } from "react-icons/fa";
// EmailJS library ကို import လုပ်ထားဖို့ မမေ့ပါနဲ့
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);

  const socialLinks = [
    {
      name: "Gmail",
      icon: SiGmail,
      link: "mailto:aungphyokhant.official@gmail.com",
      color: "text-red-500",
      handle: "aungphyokhant.official@gmail.com",
    },
    { name: "LinkedIn", icon: FaLinkedin, link: "https://linkedin.com/in/aungphyokhant", color: "text-blue-700", handle: "Aung Phyo Khant" },
    { name: "Telegram", icon: SiTelegram, link: "https://t.me/alex122004", color: "text-sky-500", handle: "@alex122004" },
    { name: "WhatsApp", icon: SiWhatsapp, link: "https://wa.me/959982835051", color: "text-green-600", handle: "+959 982 835 051" },
    { name: "Viber", icon: SiViber, link: "viber://add?number=959982835051", color: "text-purple-600", handle: "+959 982 835 051" },
    { name: "Facebook", icon: SiFacebook, link: "https://facebook.com/aungphyokhant", color: "text-blue-600", handle: "Aung Phyo Khant" },
    { name: "TikTok", icon: SiTiktok, link: "https://tiktok.com/@aungphyokhant", color: "text-slate-900", handle: "@122004apk" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    // မင်းပေးထားတဲ့ အချက်အလက်များ
    const serviceID = "service_e9w9e2p";
    const templateID = "template_rc3h5cm";
    const publicKey = "sIBQDfneGpRnb_wV6"; // Public Key အသစ်ထည့်ထားပါတယ်

    // မင်းရဲ့ Template ပုံအရ variable တွေကို ညှိထားပါတယ်
    const templateParams = {
      from_name: formData.name, // Subject ထဲက {{from_name}} အတွက်
      name: formData.name, // Body ထဲက {{name}} အတွက်
      email: formData.email, // Reply To ထဲက {{email}} အတွက်
      message: formData.message, // Body ထဲက {{message}} အတွက်
    };

    emailjs
      .send(serviceID, templateID, templateParams, publicKey)
      .then((response) => {
        console.log("SUCCESS!", response.status, response.text);
        alert("Message ပို့အောင်မြင်သွားပါပြီ။");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((err) => {
        console.error("EmailJS Error:", err);
        alert("ပို့လို့မရပါဘူး။ Dashboard မှာ Permission ပေးထားလား ပြန်စစ်ပါ။");
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left Section: Map & Socials */}
            <div className="lg:col-span-7 space-y-8">
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
                <h2 className="text-blue-600 font-bold uppercase text-xs tracking-widest mb-2">Find Me</h2>
                <h1 className="text-3xl font-black text-slate-900 mb-6">Based in Yangon, Myanmar</h1>

                {/* Map Link Fix */}
                <div className="h-64 w-full rounded-2xl overflow-hidden border border-slate-100 mb-8">
                  <div className="h-64 w-full rounded-2xl overflow-hidden border border-slate-100 mb-8">
                    <iframe
                      title="Yangon Map"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122234.3312384666!2d96.06213768257085!3d16.84364024419827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30c1ec01041071d7%3A0x6739989d25515329!2sYangon!5e0!3m2!1sen!2smm!4v1715132500000!5m2!1sen!2smm"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"></iframe>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {socialLinks.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-blue-100 group">
                      <social.icon className={`text-2xl ${social.color} group-hover:scale-110 transition-transform`} />
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{social.name}</p>
                        <p className="text-xs font-semibold text-slate-700 truncate w-32">{social.handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Section: Form */}
            <div className="lg:col-span-5">
              <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 h-full flex flex-col justify-center">
                <div className="mb-8">
                  <h3 className="text-2xl font-black text-slate-900 mb-2">Send a Message</h3>
                  <p className="text-slate-500 text-sm">I usually respond within 24 hours.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aung Phyo Khant"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all text-sm text-slate-800"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all text-sm text-slate-800"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">Your Message</label>
                    <textarea
                      rows="5"
                      required
                      placeholder="Tell me about your project..."
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all text-sm text-slate-800 resize-none"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className={`w-full py-4 ${isSending ? "bg-slate-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 active:scale-95"} text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-200 mt-4`}>
                    <span>{isSending ? "Sending..." : "Send Message"}</span>
                    <CiPaperplane size={20} className={isSending ? "animate-pulse" : ""} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
