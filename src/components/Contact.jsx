import { useState } from "react";

function Contact() {
  const [showMore, setShowMore] = useState(false);
  const certificates = [
    { title: "Work Immerssion Certificate", image: "/public/Work.jpg" },
  ];


  return (
    <section className="my-8 font-mono">
      <h2 className="text-2xl font-bold text-purple-900">Contact</h2>
      <p>Email: dalekerchaten038@gmail.com</p>
      <p>School Email: dck8322@students.uc-bcf.edu.ph</p>
      <p>Personal Contact Number: +6975 287 6349</p>
      <p></p>
    </section>
  );
}

export default Contact;
