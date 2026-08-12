import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProfile } from "../redux/slices/authSlice";

function Profile() {
  const dispatch = useDispatch();

  const { profile, profileLoading, profileError } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  if (profileLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-indigo-600"></div>

          <p className="font-medium text-gray-600">
            Loading Profile...
          </p>
        </div>
      </div>
    );
  }

  if (profileError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-6">
        <div className="rounded-2xl bg-white p-8 text-center shadow-md">
          <h2 className="text-2xl font-bold text-red-500">
            Profile Error
          </h2>

          <p className="mt-2 text-gray-500">
            {profileError}
          </p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="rounded-2xl bg-white px-8 py-10 text-center shadow-md">
          <h2 className="text-2xl font-bold text-gray-800">
            No Profile Found
          </h2>

          <p className="mt-2 text-gray-500">
            Please login first.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-4xl">

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            My Profile
          </h1>

          <p className="mt-2 text-gray-500">
            View your account information
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-xl">

          <div className="bg-indigo-600 px-8 py-10">
            <div className="flex flex-col items-center gap-5 sm:flex-row">

              <img
                src={profile.image}
                alt={profile.firstName}
                className="h-28 w-28 rounded-full border-4 border-white object-cover shadow-lg"
              />

              <div className="text-center sm:text-left">
                <h2 className="text-3xl font-bold text-white">
                  {profile.firstName} {profile.lastName}
                </h2>

                <p className="mt-1 text-indigo-100">
                  @{profile.username}
                </p>

                <p className="mt-1 text-sm text-indigo-200">
                  {profile.email}
                </p>
              </div>

            </div>
          </div>

          <div className="grid gap-5 p-8 sm:grid-cols-2">

            <div className="rounded-2xl bg-gray-50 p-5">
              <p className="text-sm font-medium text-gray-400">
                Username
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {profile.username}
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-5">
              <p className="text-sm font-medium text-gray-400">
                Email
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {profile.email}
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-5">
              <p className="text-sm font-medium text-gray-400">
                Gender
              </p>

              <p className="mt-1 capitalize font-semibold text-gray-900">
                {profile.gender}
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-5">
              <p className="text-sm font-medium text-gray-400">
                Phone
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {profile.phone}
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-5">
              <p className="text-sm font-medium text-gray-400">
                Age
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {profile.age}
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-5">
              <p className="text-sm font-medium text-gray-400">
                Birth Date
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {profile.birthDate}
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-5">
              <p className="text-sm font-medium text-gray-400">
                Blood Group
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {profile.bloodGroup}
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-5">
              <p className="text-sm font-medium text-gray-400">
                University
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {profile.university}
              </p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-5 sm:col-span-2">
              <p className="text-sm font-medium text-gray-400">
                Address
              </p>

              <p className="mt-1 font-semibold text-gray-900">
                {profile.address?.address},{" "}
                {profile.address?.city}
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;