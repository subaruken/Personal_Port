import React from 'react';

function Education(){
    return (
    <section className="my-12 font-mono">
      <h2 className="text-3xl font-semibold text-purple-900">Education</h2>
      <p className="text-lg mt-4">
        Places where I've studied and currently studying.
      </p>
      <ul className="text-lg mt-4 list-disc list-inside text-gray-1000 space-y-2">
        <li>Primary School: <a href="https://www.facebook.com/DepEdTayoSanCarlosHeightsES/"
        className="text-blue-600 hover:text-red-500 hover:underline transition-colors duration-300">San Carlos Heights Elementary School</a></li>
        <li>Junior High School: <a href="https://www.facebook.com/DepEdTayoQuezonHillNHS/"
        className="text-blue-600 hover:text-red-500 hover:underline transition-colors duration-300">Quezon Hill National High School</a></li>
        <li>Senior High School: <a href="https://www.facebook.com/DepEdTayoBCNSHS/"
        className="text-blue-600 hover:text-red-500 hover:underline transition-colors duration-300">Baguio City National Science High School</a></li>
        <li>College: <a href="https://uc-bcf.edu.ph"
        className="text-blue-600 hover:text-red-500 hover:underline transition-colors duration-300">University of the Cordilleras</a></li>
        </ul>
    </section>
  );
}


export default Education;