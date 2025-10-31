import React from 'react';

//todo: implement notification api
const NotificationsCard = () => {
  return (
    <div className="bg-white/50 rounded-xl p-8 shadow-xs flex flex-col gap-6 w-full">
      <h4 className="font-bold text-lg">Notifications</h4>
      <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-y-2 text-gray-700 pt-4">
          <p className="font-semibold text-gray-900">Edit Request:</p>
          <p className="wrap-break-word">PDF#12345 - John</p>

          <p className="font-semibold text-gray-900">Edit Request:</p>
          <p className="wrap-break-word">PDF#12345 - John</p>

          <p className="font-semibold text-gray-900">Edit Request:</p>
          <p className="wrap-break-word">PDF#12345 - John</p>

          <p className="font-semibold text-gray-900">Edit Request:</p>
          <p className="wrap-break-word">PDF#12345 - John</p>

          <p className="font-semibold text-gray-900">Edit Request:</p>
          <p className="wrap-break-word">PDF#12345 - John</p>
        </div>
    </div>
  );
};

export default NotificationsCard;