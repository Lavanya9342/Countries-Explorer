export const Contact =()=>{
    const handleFormSubmit =(formData)=>{
        // console.log(FormData.entries());
        const formInputData=Object.fromEntries
        (formData.entries());
        console.log(formInputData);

    };
    return ( 
    <section className="section-contact">
        <h2 className="container-title">Contact Us</h2>
        <div className="contact-wrapper container">
        <form action={handleFormSubmit}>
            <input type="text" required autoComplete="false" placeholder="Enter your name" name="username" className="form-control"/>
            <input type="email" required autoComplete="false" placeholder="Enter your Email" name="email" className="form-control"/>
            <textarea className="form-control" rows="10" placeholder="message" required autoComplete="off"></textarea>
            <button type="Submit" value="send">Send</button>

        </form>
        </div>
    </section>
 
    )
}