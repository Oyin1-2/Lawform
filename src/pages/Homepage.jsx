import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <div
        className="bg-cover bg-center h-[85vh] w-full"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url('src/assets/girl.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "top",
        }}
      >
        <Navbar />

        <div className="  container  px-8 ml-8 position: 'absolute', top: '10px', left: '25px'">

        <div className="w-[900px] h-[500px] flex  justify-between items-center text-white px-[60px]  mr-10  ">
          <h1 className="font-primary font-serif font-bold text-4xl  mb-16">
            Building your <br /> legal success, one <br /> step at a time.{" "}
            <br />
            <span className="text-sm font-serif text-white">
              {""}
              <button className="w-[120px] h-[40px] bg-amber-900 mt-5 rounded-3xl ">
                Let's Start
              </button>
            </span>
          </h1>

               <div className="w-[250px] h-[250px] ml-15   bg-  ">
            <p className="text-xl">
              <span className="text-3xl font-bold ">"</span>
              <br />
              Our Commitment Goes <br />
              Beyond the Courtroom, We <br />
              Dedicate To Understanding Your Unique Challenges.
              <br />
              <span className="text-xl font-serif font-bold">
                  - Shariful Islam
              </span>
            </p>
          </div>

        </div>

    
     
        <div className="w-full h-screen mt-20">

          <h2 className=""><span className="text-amber-800 font-serif  text-xl  mb-8 px-8 font-bold ">About us</span></h2>
          <hr
            style={{
              border: "none",
              backgroundColor: "brown",
              height: "1px",
              margin: "0",
              width: "1000px",
            }}
          />
          <p className="w-[1300px] mr-4 ml-15 text-amber-800  text-3xl font-sans h-[250px] p-4">
            The Law Firm boasts a team of highly skilled attorneys committed <br />To
            delivering exceptional legal services and ensuring justice for their <br />
            clients. Specializing in diverse legal fields, the Law firm provides a <br />
            Comprehensive range of legal services.
          </p>

              <div className="mt-7"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)', // 5 equal columns
        border: '1px solid #ddd',
        borderRadius: '4px',
        overflow: 'hidden',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {/* Each logo wrapped in a div with right border except last */}
      <div style={{ padding: '16px', borderRight: '1px solid #ddd', textAlign: 'center' }}>
        Barra
      </div>
      <div style={{ padding: '16px', borderRight: '1px solid #ddd', textAlign: 'center', fontWeight: 'bold', fontSize: '12px' }}>
        II BARRA <br /> Global Estimates
      </div>
      <div style={{ padding: '16px', borderRight: '1px solid #ddd', textAlign: 'center', fontWeight: 'bold' }}>
        UNISYS
      </div>
      <div style={{ padding: '16px', borderRight: '1px solid #ddd', textAlign: 'center', fontStyle: 'italic', fontWeight: 'bold' }}>
        GOODYEAR
      </div>
      <div style={{ padding: '16px', textAlign: 'center', fontWeight: 'bold'  }}>
        KENWORTH
        
      </div>
    </div>
        </div>
        </div>
        <div className="w-full bg-amber-300 ">
          <h3 className=" text-amber-800  text-xl font-bold font-serif flex justify-center items-center  border-none ">Practice Areas</h3> <br />
          <p className=" text-amber-800  text-4xl font-bold font-serif flex justify-center items-center mb-6">Where Law Meets Expertise</p>
          <div className="flex justify-center items-center bg-amber-600 w-full ">
            <div className=" w-full  bg-amber-950 mb-15 mr-10 p-10 ">
              <p className=" mb-7 border-2 border-black mr-5 p-5 justify-center items-center flex">
                <span className="text-2xl font-serif text-amber-800  mb-8 px-8  ">Criminal Defense</span>
                <br />
                
                We provide expert Crminal defense,protecting your rights with strategic 
                <br />
                legal representation.Trust us to fight for your freedom and justice.
              </p>
                  <p className=" mb-7 border-2 border-black mr-5 p-5 justify-center items-center flex">
                <span className="text-2xl font-serif text-amber-800  mb-8 px-8  ">Criminal Defense</span>
                <br />
                
                We provide expert Crminal defense,protecting your rights with strategic 
                <br />
                legal representation.Trust us to fight for your freedom and justice.
              </p>
                  <p className=" mb-7 border-2 border-black mr-5 p-5 justify-center items-center flex">
                <span className="text-2xl font-serif text-amber-800  mb-8 px-8  ">Criminal Defense</span>
                <br />
                
                We provide expert Crminal defense,protecting your rights with strategic 
                <br />
                legal representation.Trust us to fight for your freedom and justice.
              </p>
                  <p className=" mb-7 border-2 border-black mr-5 p-5 justify-center items-center flex">
                <span className="text-2xl font-serif text-amber-800  mb-8 px-8  ">Criminal Defense</span>
                <br />
                
                We provide expert Crminal defense,protecting your rights with strategic 
                <br />
                legal representation.Trust us to fight for your freedom and justice.
              </p>
              

              

              


            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
