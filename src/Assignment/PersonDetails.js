import React from 'react';

// Sample Data
export const personsData = [
  { name: "John Doe", dateOfBirth: "1990-01-15" },
  { name: "Jane Smith", dateOfBirth: "1985-05-20" },
  { name: "Alice Johnson", dateOfBirth: "1995-09-10" },
];

const PersonDetails = () => {
  
  // Age Calculation Logic
  const calculateAge = (dob) => {
    const birthday = new Date(dob);
    const today = new Date();
    
    let age = today.getFullYear() - birthday.getFullYear();
    const monthDifference = today.getMonth() - birthday.getMonth();
    
    // Adjust age if the birthday hasn't occurred yet this year
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthday.getDate())) {
      age--;
    }
    
    return age;
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Team Directory</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #333' }}>
            <th style={{ padding: '10px' }}>Name</th>
            <th style={{ padding: '10px' }}>Date of Birth</th>
            <th style={{ padding: '10px' }}>Current Age</th>
          </tr>
        </thead>
        <tbody>
          {personsData.map((person, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #ccc' }}>
              <td style={{ padding: '10px' }}>{person.name}</td>
              <td style={{ padding: '10px' }}>{person.dateOfBirth}</td>
              <td style={{ padding: '10px' }}>
                <strong>{calculateAge(person.dateOfBirth)} years old</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PersonDetails;