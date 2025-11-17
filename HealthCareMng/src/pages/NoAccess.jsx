import React from "react";
import Card from "../components/common/Card";

const NoAccess = () => {
  return (
    <Card className="p-8 text-center">
      <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
      <p className="text-gray-700 mt-3">
        You do not have permission to view this page.
      </p>
    </Card>
  );
};

export default NoAccess;
