import { Drawer, Toolbar } from "@mui/material";
import SupportIcon from '@mui/icons-material/Support';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';


export default function LeftBar() {
    return (

        <Drawer variant="permanent" anchor="left" >
            <Toolbar >
                <SupportIcon />
                <Typography variant="h5" component="div">
                    LifeOs
                </Typography>
            </Toolbar>
            <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
        </Drawer>
    )
}       