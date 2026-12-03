function DateDisplay() {
  const date = new Date();

  return (
    <div className="text-center text-white text-lg mt-8">
      {date.toLocaleDateString('en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })}
    </div>
  );
}

export default DateDisplay;