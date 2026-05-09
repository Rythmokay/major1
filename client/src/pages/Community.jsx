<<<<<<< HEAD
import { useUser } from "@clerk/clerk-react";
import React, { useEffect, useState } from "react";
import { dummyPublishedCreationData } from "../assets/assets";
import { Heart } from "lucide-react";

const Community = () => {
  const [creations, setCreations] = useState([]);
  const { user } = useUser();

  // Fetch Data
  const fetchCreations = async () => {
    try {
      setCreations(dummyPublishedCreationData || []);
    } catch (error) {
      console.error("Error fetching creations:", error);
    }
  };

  useEffect(() => {
    if (user) {
      fetchCreations();
    }
  }, [user]);

  return (
    <div className="flex-1 h-full flex flex-col gap-4 p-6">
      <h1 className="text-xl font-semibold">Creations</h1>

      <div className="bg-white h-full w-full rounded-xl overflow-y-scroll p-2">
        {creations.length === 0 ? (
          <p className="text-gray-500">No creations found</p>
        ) : (
          creations.map((creation, index) => (
            <div
              key={index}
              className="relative group inline-block p-3 w-full sm:max-w-1/2 lg:max-w-1/3"
            >
              {/* Image */}
              <img
                src={creation?.content}
                alt="creation"
                className="w-full h-full object-cover rounded-lg"
              />

              {/* Overlay */}
              <div className="absolute bottom-0 top-0 right-0 left-0 flex gap-2 items-end justify-end group-hover:justify-between p-3 rounded-lg bg-gradient-to-b from-transparent to-black/80 text-white">

                {/* Prompt */}
                <p className="text-sm hidden group-hover:block">
                  {creation?.prompt}
                </p>

                {/* Likes */}
                <div className="flex gap-1 items-center">
                  <p>{creation?.likes?.length || 0}</p>

                  <Heart
                    className={`min-w-5 h-5 cursor-pointer hover:scale-110 ${
                      creation?.likes?.includes(user?.id)
                        ? "fill-red-500 text-red-600"
                        : "text-white"
                    }`}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Community;
=======
import React from 'react'

const Community = () => {
  return (
    <div>
      <h1>Community</h1>
    </div>
  )
}

export default Community
>>>>>>> 881c5fab4014bcaeb1f8bae9e456a17dcadcc16f
