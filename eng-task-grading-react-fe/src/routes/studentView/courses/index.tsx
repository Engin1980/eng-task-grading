import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { studentViewService } from "../../../services/student-view-service";
import type { CourseDto } from "../../../model/course-dto";
import { useState, useEffect } from "react";
import { Loading } from "../../../ui/loading";
import { LoadingError } from "../../../ui/loadingError";
import { useLoadingState } from "../../../types/loadingState";
import { useToast } from "../../../hooks/use-toast";
import { useLogger } from "../../../hooks/use-logger";
import { useTranslation } from "react-i18next";

export const Route = createFileRoute("/studentView/courses/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { t } = useTranslation("student");
  const navigate = useNavigate();
  const [courses, setCourses] = useState<CourseDto[]>([]);
  const ldgState = useLoadingState();
  const tst = useToast();
  const logger = useLogger("/studentView/courses/index.tsx");

  const loadCourses = async () => {
    try {
      ldgState.setLoading();
      const courses = await studentViewService.getCourses();
      setCourses(courses);
      ldgState.setDone();
    } catch (error) {
      logger.error("Error loading courses:", error);
      tst.error(error);
      ldgState.setError(error);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  if (ldgState.loading) {
    return <Loading message={t("courses.loading")} />;
  }
  if (ldgState.error) {
    return <LoadingError message={ldgState.error} onRetry={loadCourses} />;
  }

  return (
    <div className="mx-auto">
      <div className="bg-white rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{t("courses.title")}</h1>
              <p className="text-gray-600 mt-1">
                {t("courses.subtitle")}
              </p>
            </div>
          </div>
        </div>

        {courses.length === 0 ? (
          <div className="p-6 text-center">
            <div className="text-gray-400 mb-4">
              <svg
                className="mx-auto h-12 w-12"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">
              {t("courses.emptyTitle")}
            </h3>
            <p className="text-gray-500">{t("courses.emptyText")}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() =>
                  navigate({ to: `/studentView/courses/${course.id}/tasks` })
                }
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-lg font-semibold text-blue-600 hover:text-blue-900 transition-colors">
                      {course.name || course.code}
                    </div>
                    <div className="mt-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {course.code}
                      </span>
                    </div>
                    {/* <div className="mt-3">
                      <div>
                        <span className="text-xs text-gray-500 uppercase">
                          {t("courses.tasks")}
                        </span>
                        <span className="ml-2 text-lg font-semibold text-gray-900">
                          {course.tasksCount}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 uppercase">
                          {t("courses.attendances")}
                        </span>
                        <span className="ml-2 text-lg font-semibold text-gray-900">
                          {course.attendancesCount}
                        </span>
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
