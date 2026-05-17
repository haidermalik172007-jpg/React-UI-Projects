import React from "react";

function FeaturesSpeaker() {

  const handleClick = () => {
    alert("All Speakers Opened!");
  };

  return (
    <div className="bg-gray-600 p-4">

      <h1 className="bg-green-300 text-black text-2xl text-center font-bold mb-4 p-3 rounded-lg">
        FEATURES_SPEAKER
      </h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {/* Card 1 */}
        <div className="border bg-gray-800 rounded-xl overflow-hidden">
          <img
            src="https://images.pexels.com/photos/33605542/pexels-photo-33605542.jpeg"
            className="w-full h-40 object-cover"
          />
          <div className="p-3 text-center text-white">
            <h1 className="font-bold">Elena Vaquase</h1>
            <p className="text-gray-400">Lorem ipsum dolor sit amet.</p>
            <hr className="my-2" />
            <p>Lorem ipsum dolor sit amet.</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="border bg-gray-800 rounded-xl overflow-hidden">
          <img
            src="https://images.pexels.com/photos/28570309/pexels-photo-28570309.jpeg"
            className="w-full h-40 object-cover"
          />
          <div className="p-3 text-center text-white">
            <h1 className="font-bold">Naomi Tanka</h1>
            <p className="text-gray-400">
              Lorem ipsum dolor sit amet consectetur.
            </p>
            <hr className="my-2" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="border bg-gray-800 rounded-xl overflow-hidden">
          <img
            src="https://images.pexels.com/photos/13311424/pexels-photo-13311424.jpeg"
            className="w-full h-40 object-cover"
          />
          <div className="p-3 text-center text-white">
            <h1 className="font-bold">James Okonkhow</h1>
            <p className="text-gray-400">
              Lorem ipsum dolor sit amet consectetur.
            </p>
            <hr className="my-2" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="border bg-gray-800 rounded-xl overflow-hidden">
          <img
            src="https://images.pexels.com/photos/29454771/pexels-photo-29454771.jpeg"
            className="w-full h-40 object-cover"
          />
          <div className="p-3 text-center text-white">
            <h1 className="font-bold">Sarah Lindstom</h1>
            <p className="text-gray-400">
              Lorem ipsum dolor sit amet consectetur.
            </p>
            <hr className="my-2" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
        </div>

        {/* Card 5 */}
        <div className="border bg-gray-800 rounded-xl overflow-hidden">
          <img
            src="https://media.istockphoto.com/id/2168642221/photo/enjoying-a-peaceful-moment-a-woman-sits-on-a-rocky-ledge-while-gazing-at-the-stunning.jpg?b=1&s=612x612&w=0&k=20&c=q6jCVYNP7hSGITY45JZ4pL3fZEGHbtr9vGPeUMwkGkE="
            className="w-full h-40 object-cover"
          />
          <div className="p-3 text-center text-white">
            <h1 className="font-bold">Priya Sharma</h1>
            <p className="text-gray-400">Lorem ipsum</p>
            <hr className="my-2" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
        </div>

        {/* Card 6 */}
        <div className="border bg-gray-800 rounded-xl overflow-hidden">
          <img
            src="https://images.pexels.com/photos/5917005/pexels-photo-5917005.jpeg"
            className="w-full h-40 object-cover"
          />
          <div className="p-3 text-center text-white">
            <h1 className="font-bold">Lucas Moreau</h1>
            <p className="text-gray-400">Senior Frontend Engineer</p>
            <hr className="my-2" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
          </div>
        </div>

        {/* Card 7 */}
        <div className="border bg-gray-800 rounded-xl overflow-hidden">
          <img
            src="https://media.istockphoto.com/id/1919265357/photo/close-up-portrait-of-confident-businessman-standing-in-office.jpg?b=1&s=612x612&w=0&k=20&c=mS5RuBjy8j-pqFh_5iIabHVxgiIrbmwvetxRxAHk7GU="
            className="w-full h-40 object-cover"
          />
          <div className="p-3 text-center text-white">
            <h1 className="font-bold">Ryan</h1>
            <p className="text-gray-400">DevTools Engineer</p>
            <hr className="my-2" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
        </div>

        {/* Card 8 */}
        <div className="border bg-gray-800 rounded-xl overflow-hidden">
          <img
            src="https://images.pexels.com/photos/32588096/pexels-photo-32588096.jpeg"
            className="w-full h-40 object-cover"
          />
          <div className="p-3 text-center text-white">
            <h1 className="font-bold">Tom Khals</h1>
            <p className="text-gray-400">Platform Engineer</p>
            <hr className="my-2" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
          </div>
        </div>

      </div>

      {/* Button */}
      <div className="text-center mt-5">
        <button
          onClick={handleClick}
          className="text-xl sm:text-2xl bg-green-300 text-black px-6 py-2 rounded-lg hover:bg-green-400 transition"
        >
          View All Speaker
        </button>
      </div>

    </div>
  );
}

export default FeaturesSpeaker;