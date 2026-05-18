
import { db } from "@/config/db";
import { chapterContentSlides, coursesTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq, desc } from "drizzle-orm";
import { PgColumn } from "drizzle-orm/pg-core";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
   
    const courseId = req.nextUrl.searchParams.get("courseId");
    const user = await currentUser();

    if (!courseId) {
      if (!user) {
        return NextResponse.json([]);
      }

      const userCourses = await db
        .select()
        .from(coursesTable)
        .where(eq(coursesTable.userId, user.primaryEmailAddress?.emailAddress!))
        .orderBy(desc(coursesTable.id));

      return NextResponse.json(userCourses);
    }

   
    const course = await db
      .select()
      .from(coursesTable)
      .where(eq(coursesTable.courseId, courseId));

    if (!course || course.length === 0) {
      return NextResponse.json(
        { error: "Course not found" },
        { status: 404 }
      );
    }

    
    const slides = await db
      .select()
      .from(chapterContentSlides)
      .where(eq(chapterContentSlides.courseId, courseId))
      .orderBy(chapterContentSlides.slideIndex); // ⭐ IMPORTANT

  
    return NextResponse.json({
      ...course[0],
      chapterContentSlides: slides,
    });

  } catch (error: any) {
    console.error("❌ COURSE API ERROR:", error);

    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}

function orderBy(createdAt: PgColumn<{ name: "createdAt"; tableName: "courses"; dataType: "date"; columnType: "PgTimestamp"; data: Date; driverParam: string; notNull: false; hasDefault: true; isPrimaryKey: false; isAutoincrement: false; hasRuntimeDefault: false; enumValues: undefined; baseColumn: never; identity: undefined; generated: undefined; }, {}, {}>, arg1: string) {
  throw new Error("Function not implemented.");
}
