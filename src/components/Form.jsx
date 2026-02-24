import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Form() {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const sendEmail = async (e) => {
    //ป้องกันการโหลดหน้าเว็บ
    e.preventDefault();
    setIsSending(true);
    try {
      // เรียกใช้ emailjs.sendForm พร้อมรอผลลัพธ์ด้วย await
      const result = await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      // ถ้าสำเร็จ จะมาทำงานที่นี่
      console.log("SUCCESS!", result.text);
      alert("Message sent successfully!");
      e.target.reset(); // ล้างฟอร์ม
    } catch (error) {
      // ถ้าเกิด Error จะกระโดดมาที่นี่ทันที
      console.error("FAILED...", error);
      alert("เกิดข้อผิดพลาด: " + (error.text || "Please try again"));
    } finally {
      // ไม่ว่าจะสำเร็จหรือๆม่ ก็จะปิดสถานะการส่งเสมอ
      setIsSending(false);
    }
  };
  return (
    <>
      <h3 className="text-2xl font-bold mb-6 text-center">Let's Connect</h3>
      <form
        ref={form}
        onSubmit={sendEmail}
        className="max-w-xl mx-auto space-y-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 outline-none transition-all"
        />
        <input
          type="email"
          name="email"
          required
          placeholder="Your Email"
          className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 outline-none transition-all"
        />
        <textarea
          placeholder="Your Message"
          name="message"
          required
          rows="4"
          className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 outline-none transition-all"
        ></textarea>
        <button
          type="submit"
          disabled={isSending}
          className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200"
        >
          {isSending ? "Sending..." : "Send Message"}
        </button>
      </form>
    </>
  );
}

export default Form;
