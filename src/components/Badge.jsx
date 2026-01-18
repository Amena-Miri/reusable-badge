function Badge({ label, value }) {

  return (
    <div style={{ 
      display: 'inline-block',
      padding: '10px 20px',
      margin: '10px',
      border: '2px solid #e26804',
      borderRadius: '8px',
      backgroundColor: '#fc780d',
      fontFamily: 'Arial, sans-serif'
    }}>
        <strong>{label}:</strong> {value}
    </div>

  );
}

export default Badge;