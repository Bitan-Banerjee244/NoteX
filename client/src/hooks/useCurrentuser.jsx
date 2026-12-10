import api from "@/config/axios.config";
import { useUserStore } from "@/store/store";
import { useEffect } from "react";

function useCurrentuser() {
  const setUser = useUserStore((state) => state.setUser);
  const setIsLoading = useUserStore((state) => state.setIsLoading);
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    if (user) return;

    const fetchCurrentUser = async () => {
      try {
        setIsLoading(true);
        const response = await api.get("/api/v1/me");
        console.log(response.data);
        setUser(response.data.user);
      } catch (error) {
        console.error("Error fetching current user:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCurrentUser();
  }, [user]);
}

export default useCurrentuser;
