import { useParams } from "react-router-dom";

export function DevErrorTriggerPage() {
  const { kind } = useParams<{ kind?: string }>();

  if (kind === "401") {
    throw new Response("Unauthorized", {
      status: 401,
      statusText: "Unauthorized",
    });
  }

  if (kind === "404") {
    throw new Response("Not Found", {
      status: 404,
      statusText: "Not Found",
    });
  }

  if (kind === "500") {
    throw new Response("Internal Server Error", {
      status: 500,
      statusText: "Internal Server Error",
    });
  }

  if (kind === "error") {
    throw new Error("Intentional dev test error");
  }

  throw new Response("Not Found", {
    status: 404,
    statusText: "Not Found",
  });

  return null;
}
