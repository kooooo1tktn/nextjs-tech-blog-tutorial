import { QiitaResponse } from "@/domain/Article";
import axios from "axios";

export async function GET() {
  try {
    const response = await axios.get<QiitaResponse[]>(
      "https://qiita.com/api/v2/items?query=user:ko1_tktn&per_page=20",
      {
        headers: {
          Authorization: `Bearer ${process.env.QIITA_API_KEY}`,
        },
      },
    );
    return Response.json(response.data);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(error.response?.status, error.message);
      return Response.json(
        { error: "Qiitaの記事を取得できませんでした" },
        { status: 502 },
      );
    }
    console.error(error);
    return Response.json(
      { error: "Qiitaの記事を取得できませんでした" },
      { status: 500 },
    );
  }
}
