import { NextRequest, NextResponse } from "next/server";
import { courses } from "@/app/data/courses";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.trim().toLowerCase() ?? "";

    if (!query) {
        return NextResponse.json([]);
    }

    const results = courses.filter((course) =>
        course.courseName.toLowerCase().includes(query)
    );

    return NextResponse.json(results);
}
