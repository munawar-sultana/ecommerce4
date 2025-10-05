export default function ContactPage() {
  return (
    <div className="space-y-4 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold text-blue-600">+923013668095</h1>
      <p>Have a question? We’d love to hear from you.</p>

      <form className="space-y-3 bg-white shadow p-4 rounded">
        <input type="text" placeholder="Your Name" className="w-full border rounded p-2" />
        <input type="email" placeholder="Your Email" className="w-full border rounded p-2" />
        <textarea placeholder="Your Message" className="w-full border rounded p-2" rows={4}></textarea>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Send Message
        </button>
      </form>
    </div>
  );
}
