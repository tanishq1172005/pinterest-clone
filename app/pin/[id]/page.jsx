"use client";
import Comment from "@/app/components/Comments";
import axios from "axios";
import { Heart, Send } from "lucide-react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useState, useEffect, useCallback } from "react";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";

const Pin = () => {
  const [comment, setComment] = useState("");
  const [pin, setPin] = useState({});
  const [morePins, setMorePins] = useState([]);
//   const [isLiked, setIsLiked] = useState(false);

  const { id } = useParams();
  const { data: session } = useSession();

  const fetchMorePins = useCallback(async () => {
    try {
      const response = await axios.get("/api/pin");
      setMorePins(response.data.pins);
    } catch (error) {
      console.error("Error fetching more pins:", error);
    }
  }, []);

  const fetchPin = useCallback(async () => {
    try {
      const response = await axios.get(`/api/pin/${id}`);
      setPin(response.data.pin);
    } catch (error) {
      console.error("Error fetching pin:", error);
    }
  }, [id]);

  const isLiked = pin?.likes?.some(
    (element) => session?.user?.name === element.user
  );

  const handlePostComment = async () => {
    if (session && session?.user) {
      const profileImage = session?.user?.image;
      const user = session?.user?.name;
      if (!comment || !profileImage || !user) {
        toast.error("Please add a comment");
        return;
      }
      try {
        const res = await axios.post(`/api/comments/${id}`, {
          user,
          comment,
          profileImage,
        });
        if (res.status === 201) {
          toast.success(res.data.message);
          fetchPin();
          setComment("");
        }
      } catch (error) {
        toast.error(error.response?.data?.error || "Error posting comment");
      }
    }
  };

  const handleLikePin = async () => {
    try {
      const response = await axios.post(`/api/like/${id}`);
      if (response.status === 201 || response.status === 200) {
        toast.success(response.data.message);
        fetchPin();
      } else {
        toast.error("Internal server error");
      }
    } catch (error) {
      toast.error(error.response?.data?.error || "Error liking pin");
    }
  };

  useEffect(() => {
  if (!id) return;

  const loadPinData = async () => {
    await Promise.all([fetchPin(), fetchMorePins()]);
  };

  loadPinData();
}, [id,fetchPin,fetchMorePins]);

  return (
    <>
      {pin && pin?.image?.url && morePins ? (
        <div className="min-h-screen py-3 md:py-6">
          <div className="container mx-auto px-4">
            <div className="lg:flex justify-center">
              <div className="w-fit mb-6 lg:mb-0 mx-auto lg:mx-0">
                <Image
                  src={pin?.image?.url}
                  alt="Pin"
                  className="rounded-xl shadow-lg max-h-[600px] object-cover w-auto md:ml-auto"
                  width={300}
                  height={300}
                  priority={true}
                />
              </div>

              <div className="lg:w-1/3 lg:pl-10">
                <div className="flex justify-between items-center mb-6">
                  <Heart
                    onClick={handleLikePin}
                    className={`${
                      isLiked
                        ? "bg-red-500 text-white hover:bg-red-700"
                        : "bg-transparent hover:bg-red-500"
                    } transition-all duration-300 w-10 h-10 p-2 rounded-full`}
                  />
                  <div>
                    <Link
                      href={pin?.image?.url}
                      target="_blank"
                      className="bg-red-500 text-white px-4 py-3 rounded-lg font-semibold"
                    >
                      Download
                    </Link>
                  </div>
                </div>
                <p>
                  {pin?.likes?.length <= 1
                    ? `${pin?.likes?.length} Like`
                    : `${pin?.likes?.length} Likes`}
                </p>

                <div>
                  <h3 className="text-xl font-bold mb-4">
                    {pin?.comments?.length} Comments
                  </h3>
                  <div className="max-h-96 overflow-auto">
                    {pin?.comments?.length > 0 ? (
                      pin.comments.map((element) => {
                        return (
                          <Comment
                            key={element._id}
                            user={element.user}
                            comment={element.comment}
                            profileImage={element.profileImage}
                          />
                        );
                      })
                    ) : (
                      <p className="font-semibold text-lg">No Comments Yet!</p>
                    )}
                  </div>
                  <div className="mt-4 relative">
                    <input
                      type="text"
                      placeholder="Comment"
                      className="w-full bg-gray-100 p-3 rounded-lg pr-12 focus:outline-red-500"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />
                    <Send
                      onClick={handlePostComment}
                      className="absolute right-[16px] top-[14px] text-red-500"
                    />
                  </div>
                </div>
              </div>
            </div>
            <h3 className="mt-10 text-2xl font-semibold">More to Explore</h3>
            <div className="flex space-x-4 overflow-x-auto py-4">
              {morePins &&
                morePins.map((element) => {
                  return (
                    <Link href={`/pin/${element._id}`} key={element._id}>
                      <Image
                        width={100}
                        height={100}
                        src={element?.image?.url}
                        alt={"Pin"}
                        className="w-32 h-32 object-cover rounded-lg shadow-md"
                        priority={true}
                      />
                    </Link>
                  );
                })}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex justify-center items-center min-h-[750px]">
          <ClipLoader color="#ef4444" size={120} />
        </div>
      )}
    </>
  );
};

export default Pin;