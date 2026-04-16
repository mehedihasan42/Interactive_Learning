import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen bg-base-200 p-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold text-center">
          Interactive Learning Platform
        </h1>
        <p className="text-center text-sm mt-2">
          Click on highlighted terms to explore multimedia content
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        {/* Left Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Multimedia Section */}
          <div className="bg-base-100 p-5 rounded-xl shadow">
            <h2 className="text-lg font-semibold mb-4">
              Multimedia Content Examples
            </h2>

            <div className="flex flex-wrap gap-3">
              {/* Open the modal using document.getElementById('ID').showModal() method */}
              <button className="btn" onClick={() => document.getElementById('my_modal_1').showModal()}>📄 Text</button>
              <dialog id="my_modal_1" className="modal">
                <div className="modal-box">
                  <p className="py-4">Web development is one of the most in-demand skills worldwide.
                    Companies always need websites and web apps, so job opportunities are huge.</p>
                  <div className="modal-action">
                    <form method="dialog">
                      {/* if there is a button in form, it will close the modal */}
                      <button className="btn">Close</button>
                    </form>
                  </div>
                </div>
              </dialog>
              {/* Open the modal using document.getElementById('ID').showModal() method */}
              <button className="btn" onClick={() => document.getElementById('my_modal_2').showModal()}>🖼 Image</button>
              <dialog id="my_modal_2" className="modal">
                <div className="modal-box">
                  <img src="https://i.ibb.co.com/fzBh2ZbV/green.jpg" alt="" />
                  <div className="modal-action">
                    <form method="dialog">
                      {/* if there is a button in form, it will close the modal */}
                      <button className="btn">Close</button>
                    </form>
                  </div>
                </div>
              </dialog>
              {/* Open the modal using document.getElementById('ID').showModal() method */}
              <button
                className="btn"
                onClick={() => document.getElementById('my_modal_3').showModal()}
              >
                🔊 Audio
              </button>

              <dialog id="my_modal_3" className="modal">
                <div className="modal-box">

                  <h3 className="font-bold text-lg mb-4">Listen Audio</h3>

                  {/* Audio Player */}
                  <div className="w-full">
                    <audio controls className="w-full">
                      <source src="/assets/audio.mp3" type="audio/mpeg" />
                      Your browser does not support the audio element.
                    </audio>
                  </div>
                  <div className="modal-action">
                    <form method="dialog">
                      <button className="btn">Close</button>
                    </form>
                  </div>

                </div>
              </dialog>
              {/* Open the modal using document.getElementById('ID').showModal() method */}
             <button
                className="btn"
                onClick={() => document.getElementById('my_modal_4').showModal()}
              >
               🎬 MyVid
              </button>

              <dialog id="my_modal_4" className="modal">
                <div className="modal-box max-w-3xl">

                  <h3 className="font-bold text-lg mb-4">Watch Video</h3>

                  {/* Video */}
                  <div className="w-full aspect-video">
                    <iframe
                      className="w-full h-full rounded-lg"
                      src="https://www.youtube.com/embed/X3hu2t7846c"
                      title="YouTube video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>

                  <div className="modal-action">
                    <form method="dialog">
                      <button className="btn">Close</button>
                    </form>
                  </div>

                </div>
              </dialog>
              {/* Open the modal using document.getElementById('ID').showModal() method */}
              <button
                className="btn"
                onClick={() => document.getElementById('my_modal_5').showModal()}
              >
                ▶ YouTube
              </button>

              <dialog id="my_modal_5" className="modal">
                <div className="modal-box max-w-3xl">

                  <h3 className="font-bold text-lg mb-4">Watch Video</h3>

                  {/* Video */}
                  <div className="w-full aspect-video">
                    <iframe
                      className="w-full h-full rounded-lg"
                      src="https://www.youtube.com/embed/X3hu2t7846c"
                      title="YouTube video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>

                  <div className="modal-action">
                    <form method="dialog">
                      <button className="btn">Close</button>
                    </form>
                  </div>

                </div>
              </dialog>
            </div>
          </div>

          {/* Article Section */}
          <div className="bg-base-100 p-5 rounded-xl shadow">
            <h2 className="text-lg font-semibold mb-4">
              News Article with Interactive Elements
            </h2>

            <p className="text-sm leading-relaxed">
              বাংলাদেশের অর্থনৈতিক উন্নয়নের ক্ষেত্রে গুরুত্বপূর্ণ ভূমিকা রাখছে
              প্রযুক্তি খাত। AI এবং
               <button className="text-blue-600 underline cursor-pointer" onClick={() => document.getElementById('my_modal_1').showModal()}>Web Development</button>
              <dialog id="my_modal_1" className="modal">
                <div className="modal-box">
                  <p className="py-4">Web development is one of the most in-demand skills worldwide.
                    Companies always need websites and web apps, so job opportunities are huge.</p>
                  <div className="modal-action">
                    <form method="dialog">
                      {/* if there is a button in form, it will close the modal */}
                      <button className="btn">Close</button>
                    </form>
                  </div>
                </div>
              </dialog>
              বর্তমানে দ্রুত বিকাশমান ক্ষেত্র।
            </p>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="bg-base-100 p-5 rounded-xl shadow space-y-3">
          <h2 className="text-lg font-semibold">Expandable Content</h2>

          <div className="collapse collapse-arrow bg-base-200">
            <input type="checkbox" />
            <div className="collapse-title font-medium">Introduction</div>
            <div className="collapse-content text-sm">
              Basic introduction content here.
            </div>
          </div>

          <div className="collapse collapse-arrow bg-base-200">
            <input type="checkbox" />
            <div className="collapse-title font-medium">
              Detailed Explanation
            </div>
            <div className="collapse-content text-sm">
              Detailed explanation content here.
            </div>
          </div>

          <div className="collapse collapse-arrow bg-base-200">
            <input type="checkbox" />
            <div className="collapse-title font-medium">
              Additional Resources
            </div>
            <div className="collapse-content text-sm">
              Extra resources content here.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
