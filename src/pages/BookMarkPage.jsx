import React, { useEffect, useState } from "react";
import Card from "../components/CardComponents";
import { useNavigate } from "react-router-dom";

export default function BookMarkPage() {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, isLoading] = useState(true);

  return <></>;
}
