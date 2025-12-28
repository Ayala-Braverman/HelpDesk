import axios from "axios";
import Swal from "sweetalert2";
import { useForm } from "react-hook-form";
import { COMMENTS_QUERY_KEY } from "../../Query/useQuery";
import { useQueryClient } from "@tanstack/react-query";
import { Box, TextField, IconButton, InputAdornment } from "@mui/material";
import { Send as SendIcon } from "@mui/icons-material";
import { useUserContext } from "../../Context/userContext";


export const getComments = async (ticketId: number, token: string) => {
    try {
        const res = await axios.get(
            import.meta.env.VITE_API_URL + `/tickets/${ticketId}/comments`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        console.log("Comments loaded successfully:",res.data);
        return res.data;

    }
    catch (error) {
        console.error("Loading comments failed", error);
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: error instanceof Error ? error.message : "Failed to load comments! Please try again.",
        });
    }
}

export const AddComment= ({ ticketId }: { ticketId: number }) => {
    const queryClient = useQueryClient();
    const { user } = useUserContext();
    const token = user?.token ;
    type Comment = {
        content: string;
    }
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<Comment>();
    const onSubmit = async (data: Comment) => {
        try {
            await axios.post(
                import.meta.env.VITE_API_URL + `/tickets/${ticketId}/comments`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            queryClient.invalidateQueries({ queryKey: [COMMENTS_QUERY_KEY, ticketId] });
            console.log("Adding comment successful:");
        }
        catch (error) {
            console.error("Adding comment failed", error);
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error instanceof Error ? error.message : "Failed to add comment! Please try again.",
            });
        }
    }
    return (
        <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            sx={{
                display: 'flex',
                gap: 1,
                alignItems: 'flex-end',
                p: 2,
                backgroundColor: '#ffffff',
                borderTop: '1px solid #e2e8f0',
                borderRadius: '0 0 8px 8px',
                mt: 2,
            }}
        >
            <TextField
                fullWidth
                placeholder="Write a comment..."
                {...register("content", { required: "Comment content is required" })}
                error={!!errors.content}
                helperText={errors.content?.message}
                disabled={isSubmitting}
                multiline
                maxRows={4}
                size="small"
                sx={{
                    '& .MuiOutlinedInput-root': {
                        backgroundColor: '#f9fafb',
                        '&:hover': { backgroundColor: '#f3f4f6' },
                    },
                }}
                InputProps={{
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                type="submit"
                                disabled={isSubmitting}
                                size="small"
                                sx={{
                                    color: '#2563eb',
                                    '&:hover': {
                                        backgroundColor: '#dbeafe',
                                    },
                                }}
                            >
                                <SendIcon fontSize="small" />
                            </IconButton>
                        </InputAdornment>
                    ),
                }}
            />
        </Box>
    );
}

