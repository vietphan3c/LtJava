import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  CircularProgress,
  Box,
  Avatar,
  Grid,
  Paper,
  Chip,
  Button,
  Fade,
  Stack,
} from "@mui/material";
import { blue, grey } from "@mui/material/colors";
import { authProvider } from "../auth/authProvider";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import PeopleIcon from "@mui/icons-material/People";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import BarChartIcon from "@mui/icons-material/BarChart";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

const KpiCard = ({ title, value, icon, color }) => (
  <Paper
    sx={{
      p: 3,
      display: "flex",
      alignItems: "center",
      borderRadius: 4,
      transition: "transform 0.3s, box-shadow 0.3s",
      boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
      background: "white",
      "&:hover": {
        transform: "translateY(-6px)",
        boxShadow: "0 10px 24px rgba(0,0,0,0.1)",
      },
    }}
  >
    <Avatar
      sx={{
        bgcolor: `${color}.main`,
        color: "white",
        mr: 2,
        width: 64,
        height: 64,
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      {icon}
    </Avatar>
    <Box>
      <Typography variant="body2" color="textSecondary">
        {title}
      </Typography>
      <Typography variant="h5" fontWeight="bold">
        {value}
      </Typography>
    </Box>
  </Paper>
);

export const Dashboard = () => {
  const [authStatus, setAuthStatus] = useState<string | null>(null);

  useEffect(() => {
    authProvider
      .checkAuth({})
      .then(() => setAuthStatus("Authenticated"))
      .catch(() => setAuthStatus("Not Authenticated"));
  }, []);

  return (
    <Fade in timeout={800}>
      <Box
        sx={{
          flexGrow: 1,
          p: 4,
          backgroundColor: grey[100],
          minHeight: "100vh",
        }}
      >
        <Grid container spacing={4}>
          {/* Card chào mừng */}
          <Grid item xs={12}>
            <Card
              sx={{
                borderRadius: 4,
                boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
                background: `linear-gradient(120deg, ${blue[700]}, ${blue[400]})`,
                color: "white",
              }}
            >
              <CardHeader
                avatar={
                  <Avatar
                    sx={{
                      bgcolor: "white",
                      color: blue[700],
                      width: 64,
                      height: 64,
                    }}
                  >
                    <AdminPanelSettingsIcon />
                  </Avatar>
                }
                title="Bảng điều khiển quản trị"
                titleTypographyProps={{ variant: "h4", fontWeight: "bold" }}
              />

              <CardContent>
                <Typography variant="body1" mb={2}>
                  Xin chào, chúc bạn một ngày làm việc hiệu quả! 🎯
                  <br />
                  Dưới đây là tổng quan hệ thống và các hành động nhanh.
                </Typography>

                {authStatus === null ? (
                  <Box display="flex" alignItems="center">
                    <CircularProgress
                      size={24}
                      sx={{ color: "white", mr: 1 }}
                    />
                    <Typography>Đang kiểm tra xác thực...</Typography>
                  </Box>
                ) : (
                  <Chip
                    icon={
                      authStatus === "Authenticated" ? (
                        <CheckCircleIcon />
                      ) : (
                        <ErrorIcon />
                      )
                    }
                    label={
                      authStatus === "Authenticated"
                        ? "Đã xác thực"
                        : "Xác thực thất bại"
                    }
                    color={authStatus === "Authenticated" ? "success" : "error"}
                    sx={{
                      bgcolor: "rgba(255,255,255,0.25)",
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "1rem",
                      px: 1.5,
                      "& .MuiChip-icon": {
                        color:
                          authStatus === "Authenticated"
                            ? "#4caf50"
                            : "#f44336",
                      },
                    }}
                  />
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* KPI Section */}
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard
              title="Người dùng mới"
              value="1,250"
              icon={<PeopleIcon fontSize="large" />}
              color="primary"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard
              title="Doanh thu (Tuần)"
              value="$12,800"
              icon={<MonetizationOnIcon fontSize="large" />}
              color="success"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard
              title="Lượt truy cập"
              value="45,6K"
              icon={<BarChartIcon fontSize="large" />}
              color="warning"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard
              title="Tác vụ chờ"
              value="12"
              icon={<ErrorIcon fontSize="large" />}
              color="error"
            />
          </Grid>

          {/* Quick Actions */}
          <Grid item xs={12} md={6}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 4,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                height: "100%",
                background: "white",
              }}
            >
              <Typography variant="h6" fontWeight="bold" mb={2}>
                Hành động nhanh
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Button
                  variant="contained"
                  startIcon={<AddCircleOutlineIcon />}
                  size="large"
                  sx={{
                    borderRadius: 3,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    "&:hover": {
                      transform: "scale(1.03)",
                    },
                  }}
                >
                  Tạo bài viết
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<PeopleIcon />}
                  size="large"
                  sx={{
                    borderRadius: 3,
                    "&:hover": {
                      borderColor: blue[500],
                      backgroundColor: blue[50],
                    },
                  }}
                >
                  Quản lý người dùng
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<BarChartIcon />}
                  size="large"
                  sx={{
                    borderRadius: 3,
                    "&:hover": {
                      borderColor: blue[500],
                      backgroundColor: blue[50],
                    },
                  }}
                >
                  Xem báo cáo
                </Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Fade>
  );
};
