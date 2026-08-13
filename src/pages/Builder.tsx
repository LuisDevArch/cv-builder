function Builder() {
  return (
    <main>
      <h1>Create your resume</h1>

      <p>Let's start with your basic information.</p>

      <form>
        <label>
          Full Name
          <input type="text" placeholder="John Smith" />
        </label>

        <label>
          Email
          <input type="email" placeholder="john@example.com" />
        </label>

        <label>
          Phone
          <input type="tel" placeholder="+1 403 555 1234" />
        </label>

        <button type="submit">Continue</button>
      </form>
    </main>
  );
}

export default Builder;